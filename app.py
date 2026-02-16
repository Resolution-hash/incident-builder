from flask import Flask, render_template, request, jsonify, session
import json
import os
from datetime import datetime
import uuid
import requests
from requests.auth import HTTPBasicAuth
import urllib3
import logging
    

logging.basicConfig(level=logging.DEBUG)
    
# Получаем логгер Flask
flask_logger = logging.getLogger('werkzeug')
flask_logger.setLevel(logging.DEBUG)
    
# Создаем хендлер для вывода в консоль
handler = logging.StreamHandler()
handler.setLevel(logging.DEBUG)

# Формат для логов
formatter = logging.Formatter(
    '%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    datefmt='%H:%M:%S'
)
handler.setFormatter(formatter)
flask_logger.addHandler(handler)
    
# Отключаем предупреждения о SSL
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

app = Flask(__name__)
app.secret_key = 'your-secret-key-here'

# Отключаем кэширование для разработки
app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 0
app.config['TEMPLATES_AUTO_RELOAD'] = True

# Пути к файлам данных
DATA_DIR = 'data'
TEMPLATES_FILE = os.path.join(DATA_DIR, 'incident_templates.json')
LINKS_FILE = os.path.join(DATA_DIR, 'link_templates.json')

# Создаем директорию для данных, если она не существует
os.makedirs(DATA_DIR, exist_ok=True)

# Координаторы инцидента
COORDINATORS = [
    
    'Ручное заполнение'
]

# Группы пользователей
AFFECTED_GROUPS = [
    'Без влияния',
    'Все пользователи',
    'Часть пользователей',
    'Проф.пользователи',
    'Ручное заполнение'
]

def load_data(filename, default=[]):
    """Загружает данные из JSON файла"""
    try:
        if os.path.exists(filename):
            with open(filename, 'r', encoding='utf-8') as f:
                return json.load(f)
    except (json.JSONDecodeError, FileNotFoundError) as e:
        print(f"Ошибка загрузки файла {filename}: {e}")
    return default

def save_data(filename, data):
    """Сохраняет данные в JSON файл"""
    with open(filename, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

def create_jira_issue(issue_data):
    try:
        print(f"Создание задачи в Jira с использованием токена...")
        
        # Извлекаем данные
        jiraToken = issue_data.get('jiraToken')
        summary = issue_data.get('summary', '')
        project_key = issue_data.get('projectKey', 'HRPITSM')
        issue_type = issue_data.get('issueType', 'Epic')
        description = issue_data.get('description', '')
        incident_number = issue_data.get('incidentNumber', '')
        epic_type_value = issue_data.get('epicType', 'Run / Operations / Группировка задач')
        
        # Проверяем обязательные поля
        if not all([jiraToken, summary, project_key, issue_type]):
            return {
                "success": False,
                "error": "Не все обязательные поля заполнены",
                "status_code": 400
            }
        
        # URL для создания задачи в Jira
        jira_url = "https://jira.URL.ru"
        api_url = f"{jira_url}/rest/api/2/issue"
        
        # Формируем данные для создания задачи
        issue_payload = {
            "fields": {
                "project": {
                    "key": project_key
                },
                "summary": summary,
                "description": description,
                "issuetype": {
                    "name": issue_type
                }
            }
        }
        
        # Добавляем кастомные поля если есть
        if incident_number:
            issue_payload["fields"]["customfield_10007"] = incident_number

        if epic_type_value:
            issue_payload["fields"]["customfield_19100"] = {
                "value": epic_type_value
            }
        
        print(f"Отправка запроса в Jira: {api_url}")
        
        # Преобразуем данные в JSON с правильной кодировкой
        json_data = json.dumps(issue_payload, ensure_ascii=False)
        
        # Создаем сессию с авторизацией через токен
        session = requests.Session()
        session.verify = False
        session.headers.update({
            "Authorization": f"Bearer {jiraToken}",
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": "IncidentBuilder/1.0"
        })
        
        # Отправляем запрос
        response = session.post(
            url=api_url,
            data=json_data.encode('utf-8'),  # Явное кодирование в UTF-8
            timeout=30
        )
        
        print(f"Статус код ответа Jira: {response.status_code}")
        
        if response.status_code == 201:
            result = response.json()
            issue_key = result.get('key')
            issue_id = result.get('id')
            
            print(f"✅ Задача успешно создана: {issue_key}")
            
            return {
                "success": True,
                "issueKey": issue_key,
                "link": f"{jira_url}/browse/{issue_key}",
                "message": "Задача успешно создана",
                "status_code": 201
            }
            
        elif response.status_code == 400:
            try:
                error_data = response.json()
                error_message = f"Ошибка в запросе: {error_data.get('errors', {})}, {error_data.get('errorMessages', [])}"
            except:
                error_message = f"Ошибка в запросе: {response.text[:500]}"
            print(f"❌ {error_message}")
            return {
                "success": False,
                "error": error_message,
                "status_code": 400
            }
            
        elif response.status_code == 401:
            error_message = "Ошибка авторизации. Проверьте токен"
            print(f"❌ {error_message}")
            return {
                "success": False,
                "error": error_message,
                "status_code": 401
            }
            
        elif response.status_code == 403:
            error_message = "Доступ запрещен. Проверьте права пользователя"
            print(f"❌ {error_message}")
            return {
                "success": False,
                "error": error_message,
                "status_code": 403
            }
            
        else:
            error_message = f"Неожиданный ответ от сервера: {response.status_code}"
            print(f"⚠️ {error_message}")
            print(f"Текст ответа: {response.text[:500]}")
            return {
                "success": False,
                "error": error_message,
                "status_code": response.status_code,
                "response_text": response.text[:1000]
            }
            
    except requests.exceptions.RequestException as e:
        error_message = f"Ошибка сети при создании задачи в Jira: {str(e)}"
        print(f"❌ {error_message}")
        return {
            "success": False,
            "error": error_message
        }
    except Exception as e:
        error_message = f"Неожиданная ошибка при создании задачи в Jira: {str(e)}"
        print(f"❌ {error_message}")
        import traceback
        print(f"Трассировка ошибки: {traceback.format_exc()}")
        return {
            "success": False,
            "error": error_message
        }

# НОВЫЙ ЭНДПОИНТ ДЛЯ СОЗДАНИЯ ИНЦИДЕНТА
@app.route('/api/incidents/create', methods=['POST'])
def create_incident():
    """
    Принимает запрос от фронтенда и перенаправляет его как JSON-RPC запрос на внешний сервер
    
    """
    print(f"POST /api/incidents/create")
    
    try:
        # Получаем данные от фронтенда
        data = request.json
        
        # Проверяем обязательные поля
        if not data:
            return jsonify({
                'success': False,
                'error': 'Не переданы данные'
            }), 400
        
        
        if not title:
            return jsonify({
                'success': False,
                'error': 'Поле title обязательно для заполнения'
            }), 400
        
        external_server_url = "URL"
        
        # Формируем JSON-RPC запрос для внешнего сервера
        jsonrpc_request = {
            "jsonrpc": "2.0",
            "id": 1,
            "method": "createIncident",
            "params": {
                "hpsmService": data.get('hpsmService', 'HR-платформа: 3-я линия. SRE HR (Мулевский А.А.) (00021228)'),
                "hpsmAssignmentGroup": data.get('hpsmAssignmentGroup', 'Дежурный SAP BASIS (00647452)'),
                "state": data.get('state', 'OPEN'),
                "problemUrl": data.get('problemUrl', 'url'),
                "title": data.get('title', '')
            }
        }
        print(jsonrpc_request)
        
        print(f"Отправляем JSON-RPC запрос на {external_server_url}.")
        
        # Отправляем запрос на внешний сервер
        response = requests.post(
            external_server_url,
            json=jsonrpc_request,
            headers={'Content-Type': 'application/json'},
            timeout=30
        )
        
        # Возвращаем ответ от внешнего сервера как есть
        return jsonify(response.json()), response.status_code
        
    except requests.exceptions.RequestException as e:
        print(f"❌ Ошибка сети при отправке запроса на внешний сервер: {str(e)}")
        return jsonify({
            'jsonrpc': '2.0',
            'error': {
                'code': -32000,
                'message': f'Ошибка сети: {str(e)}'
            },
            'id': 1
        }), 502
        
    except Exception as e:
        print(f"❌ Ошибка при создании инцидента: {e}")
        import traceback
        print(f"Трассировка ошибки: {traceback.format_exc()}")
        return jsonify({
            'jsonrpc': '2.0',
            'error': {
                'code': -32603,
                'message': f'Внутренняя ошибка сервера: {str(e)}'
            },
            'id': 1
        }), 500

@app.route('/')
def index():
    """Главная страница"""
    print("=" * 60)
    print("Запрос к главной странице /")
    
    # Проверяем существование файла шаблона
    template_path = os.path.join(app.template_folder, 'index.html')
    print(f"Путь к шаблону: {template_path}")
    print(f"Шаблон существует: {os.path.exists(template_path)}")
    
    # Проверяем статические файлы
    static_css = os.path.join(app.static_folder, 'style.css')
    static_js = os.path.join(app.static_folder, 'script.js')
    print(f"CSS файл: {static_css}, существует: {os.path.exists(static_css)}")
    print(f"JS файл: {static_js}, существует: {os.path.exists(static_js)}")
    
    try:
        return render_template('index.html')
    except Exception as e:
        print(f"Ошибка рендеринга шаблона: {e}")
        return f"""
        <!DOCTYPE html>
        <html>
        <head><title>Ошибка загрузки</title></head>
        <body>
            <h1>Ошибка загрузки шаблона</h1>
            <p>{str(e)}</p>
            <p>Проверьте наличие файла templates/index.html</p>
        </body>
        </html>
        """

@app.route('/debug')
def debug():
    """Страница отладки"""
    info = {
        'current_directory': os.getcwd(),
        'template_folder': app.template_folder,
        'static_folder': app.static_folder,
        'files_exist': {
            'templates/index.html': os.path.exists(os.path.join(app.template_folder, 'index.html')),
            'static/style.css': os.path.exists(os.path.join(app.static_folder, 'style.css')),
            'static/script.js': os.path.exists(os.path.join(app.static_folder, 'script.js')),
            'data/incident_templates.json': os.path.exists(TEMPLATES_FILE),
            'data/link_templates.json': os.path.exists(LINKS_FILE),
            'data/incidents.json': os.path.exists(INCIDENTS_FILE)
        },
        'app_config': {
            'SEND_FILE_MAX_AGE_DEFAULT': app.config.get('SEND_FILE_MAX_AGE_DEFAULT'),
            'TEMPLATES_AUTO_RELOAD': app.config.get('TEMPLATES_AUTO_RELOAD')
        }
    }
    return jsonify(info)

# API эндпоинты
@app.route('/api/templates', methods=['GET'])
def get_templates():
    """Получить все шаблоны инцидентов"""
    print(f"GET /api/templates")
    templates = load_data(TEMPLATES_FILE, [])
    print(f"Загружено шаблонов: {len(templates)}")
    return jsonify(templates)

@app.route('/api/templates', methods=['POST'])
def create_template():
    """Создать новый шаблон инцидента"""
    print(f"POST /api/templates")
    data = request.json
    print(f"Данные: {data}")
    
    template_id = str(uuid.uuid4())
    
    template = {
        'id': template_id,
        'problemName': data.get('problemName'),
        'impact': data.get('impact'),
        'startTime': data.get('startTime'),
        'estimatedResolution': data.get('estimatedResolution'),
        'incidentNumber': data.get('incidentNumber'),
        'jazzLink': data.get('jazzLink'),
        'timestamp': datetime.now().isoformat(),
        'displayTimestamp': datetime.now().strftime('%d.%m.%Y, %H:%M:%S'),
        'status': 'active',
        'statusUpdates': []
    }
    
    templates = load_data(TEMPLATES_FILE, [])
    templates.insert(0, template)
    save_data(TEMPLATES_FILE, templates)
    
    print(f"Создан шаблон с ID: {template_id}")
    return jsonify({'success': True, 'id': template_id})

@app.route('/api/templates/<template_id>', methods=['PUT'])
def update_template(template_id):
    """Обновить шаблон инцидента"""
    print(f"PUT /api/templates/{template_id}")
    data = request.json
    
    templates = load_data(TEMPLATES_FILE, [])
    
    for i, template in enumerate(templates):
        if template['id'] == template_id:
            templates[i].update({
                'problemName': data.get('problemName'),
                'impact': data.get('impact'),
                'startTime': data.get('startTime'),
                'estimatedResolution': data.get('estimatedResolution'),
                'incidentNumber': data.get('incidentNumber'),
                'jazzLink': data.get('jazzLink'),
                'updatedAt': datetime.now().strftime('%d.%m.%Y, %H:%M:%S')
            })
            save_data(TEMPLATES_FILE, templates)
            return jsonify({'success': True})
    
    return jsonify({'success': False, 'error': 'Template not found'}), 404

@app.route('/api/templates/<template_id>', methods=['DELETE'])
def delete_template(template_id):
    """Удалить шаблон инцидента"""
    print(f"DELETE /api/templates/{template_id}")
    templates = load_data(TEMPLATES_FILE, [])
    templates = [t for t in templates if t['id'] != template_id]
    save_data(TEMPLATES_FILE, templates)
    return jsonify({'success': True})

@app.route('/api/templates/<template_id>/status', methods=['POST'])
def add_status_update(template_id):
    """Добавить обновление статуса"""
    print(f"POST /api/templates/{template_id}/status")
    data = request.json
    
    templates = load_data(TEMPLATES_FILE, [])
    
    for template in templates:
        if template['id'] == template_id:
            status_update = {
                'id': str(uuid.uuid4()),
                'templateId': template_id,
                'problemName': data.get('problemName'),
                'impact': data.get('impact'),
                'estimatedResolution': data.get('estimatedResolution'),
                'details': data.get('details'),
                'timestamp': datetime.now().isoformat(),
                'displayTimestamp': datetime.now().strftime('%d.%m.%Y, %H:%M:%S'),
                'type': 'status'
            }
            
            if 'statusUpdates' not in template:
                template['statusUpdates'] = []
            
            template['statusUpdates'].insert(0, status_update)
            template['estimatedResolution'] = data.get('estimatedResolution')
            
            save_data(TEMPLATES_FILE, templates)
            return jsonify({'success': True, 'statusId': status_update['id']})
    
    return jsonify({'success': False, 'error': 'Template not found'}), 404

@app.route('/api/templates/<template_id>/status/<status_id>', methods=['PUT'])
def update_status(template_id, status_id):
    """Обновить статус инцидента"""
    print(f"PUT /api/templates/{template_id}/status/{status_id}")
    data = request.json
    
    templates = load_data(TEMPLATES_FILE, [])
    
    for template in templates:
        if template['id'] == template_id:
            for i, status in enumerate(template.get('statusUpdates', [])):
                if status['id'] == status_id:
                    template['statusUpdates'][i].update({
                        'problemName': data.get('problemName'),
                        'impact': data.get('impact'),
                        'estimatedResolution': data.get('estimatedResolution'),
                        'details': data.get('details'),
                        'updatedAt': datetime.now().strftime('%d.%m.%Y, %H:%M:%S')
                    })
                    
                    template['estimatedResolution'] = data.get('estimatedResolution')
                    
                    save_data(TEMPLATES_FILE, templates)
                    return jsonify({'success': True})
    
    return jsonify({'success': False, 'error': 'Status not found'}), 404

@app.route('/api/templates/<template_id>/complete', methods=['POST'])
def complete_incident(template_id):
    """Завершить инцидент"""
    print(f"POST /api/templates/{template_id}/complete")
    data = request.json
    
    templates = load_data(TEMPLATES_FILE, [])
    
    for template in templates:
        if template['id'] == template_id:
            completion_update = {
                'id': str(uuid.uuid4()),
                'templateId': template_id,
                'problemName': data.get('problemName'),
                'impact': data.get('impact'),
                'details': data.get('details'),
                'timestamp': datetime.now().isoformat(),
                'displayTimestamp': datetime.now().strftime('%d.%m.%Y, %H:%M:%S'),
                'type': 'completion'
            }
            
            if 'statusUpdates' not in template:
                template['statusUpdates'] = []
            
            template['statusUpdates'].insert(0, completion_update)
            template['status'] = 'completed'
            template['completedAt'] = datetime.now().strftime('%d.%m.%Y, %H:%M:%S')
            
            save_data(TEMPLATES_FILE, templates)
            return jsonify({'success': True})
    
    return jsonify({'success': False, 'error': 'Template not found'}), 404

# API для шаблонов ссылок
@app.route('/api/links', methods=['GET'])
def get_links():
    """Получить все шаблоны ссылок"""
    print(f"GET /api/links")
    links = load_data(LINKS_FILE, [])
    print(f"Загружено ссылок: {len(links)}")
    return jsonify(links)

@app.route('/api/links', methods=['POST'])
def create_link():
    """Создать новый шаблон ссылки"""
    print(f"POST /api/links")
    data = request.json
    
    link = {
        'id': str(uuid.uuid4()),
        'name': data.get('name'),
        'url': data.get('url')
    }
    
    links = load_data(LINKS_FILE, [])
    links.append(link)
    save_data(LINKS_FILE, links)
    
    return jsonify({'success': True, 'id': link['id']})

@app.route('/api/links/<link_id>', methods=['DELETE'])
def delete_link(link_id):
    """Удалить шаблон ссылки"""
    print(f"DELETE /api/links/{link_id}")
    links = load_data(LINKS_FILE, [])
    links = [link for link in links if link['id'] != link_id]
    save_data(LINKS_FILE, links)
    return jsonify({'success': True})

# API для получения данных для форм
@app.route('/api/data/coordinators')
def get_coordinators():
    """Получить список координаторов"""
    print(f"GET /api/data/coordinators")
    return jsonify(COORDINATORS)

@app.route('/api/data/affected-groups')
def get_affected_groups():
    """Получить список групп пользователей"""
    print(f"GET /api/data/affected-groups")
    return jsonify(AFFECTED_GROUPS)

# API для создания задач в Jira
@app.route('/api/create-jira-issue', methods=['POST'])
def api_create_jira_issue():
  
    print(f"POST /api/create-jira-issue")
    
    try:
        # Получаем данные из запроса
        data = request.json
        print(f"Данные запроса получены")
        
        # Проверяем обязательные поля
        required_fields = ['jiraToken', 'summary']
        missing_fields = [field for field in required_fields if not data.get(field)]
        
        if missing_fields:
            error_msg = f"Отсутствуют обязательные поля: {', '.join(missing_fields)}"
            print(f"❌ {error_msg}")
            return jsonify({
                'success': False,
                'error': error_msg
            }), 400
        
        # Создаем задачу в Jira
        result = create_jira_issue(data)
        
        # Если задача успешно создана, сохраняем информацию в шаблоне
        if result.get('success') and data.get('templateId'):
            try:
                templates = load_data(TEMPLATES_FILE, [])
                for template in templates:
                    if template['id'] == data.get('templateId'):
                        if 'jiraIssues' not in template:
                            template['jiraIssues'] = []
                        
                        template['jiraIssues'].append({
                            'issueKey': result.get('issueKey'),
                            'issueId': result.get('issueId'),
                            'link': result.get('link'),
                            'createdAt': datetime.now().strftime('%d.%m.%Y, %H:%M:%S'),
                            'summary': data.get('summary'),
                            'projectKey': data.get('projectKey')
                        })
                        
                        save_data(TEMPLATES_FILE, templates)
                        print(f"Информация о Jira задаче сохранена в шаблоне {data.get('templateId')}")
                        break
            except Exception as e:
                print(f"⚠️ Ошибка при сохранении информации о Jira задаче: {e}")
        
        # Возвращаем результат
        status_code = result.get('status_code', 200)
        return jsonify(result), status_code
        
    except Exception as e:
        error_msg = f"Внутренняя ошибка сервера: {str(e)}"
        print(f"❌ {error_msg}")
        import traceback
        print(f"Трассировка ошибки: {traceback.format_exc()}")
        return jsonify({
            'success': False,
            'error': error_msg
        }), 500

@app.route('/api/create-jira-issue/test', methods=['GET'])
def test_jira_connection():
    """
    Тестовый эндпоинт для проверки соединения с Jira
    """
    print(f"GET /api/create-jira-issue/test")
    
    test_data = {
        'jiraToken': 'jiraToken',
        'summary': 'Тестовая задача',
        'projectKey': 'HRPITSM',
        'issueType': 'Задача',
        'description': 'Это тестовая задача для проверки соединения с Jira',
        'incidentNumber': 'TEST-001',
        'templateId': 'test-template-id'
    }
    
    return jsonify({
        'message': 'Тестовый эндпоинт Jira API',
        'endpoint': '/api/create-jira-issue',
        'method': 'POST',
        'required_fields': ['username', 'password', 'summary', 'projectKey', 'issueType'],
        'optional_fields': ['description', 'incidentNumber', 'templateId'],
        'example_request': test_data,
        'note': 'Для реального создания задачи используйте POST запрос с данными'
    })


@app.before_request
def log_request_info():
    """Логирование всех запросов"""
    print(f"[{datetime.now().strftime('%H:%M:%S')}] {request.method} {request.path}")

if __name__ == '__main__':
    # Выводим информацию о запуске
    print("=" * 80)
    print("ЗАПУСК INCIDENT BUILDER FLASK")
    print("=" * 80)
    
    # Проверяем структуру проекта
    project_root = os.getcwd()
    print(f"Корневая директория: {project_root}")
    
    # Создаем необходимые директории
    for directory in ['templates', 'static', 'data']:
        dir_path = os.path.join(project_root, directory)
        if not os.path.exists(dir_path):
            os.makedirs(dir_path)
            print(f"Создана директория: {directory}")
        else:
            print(f"Директория существует: {directory}")
    
    # Проверяем необходимые файлы
    required_files = {
        'templates/index.html': 'HTML шаблон',
        'static/style.css': 'Файл стилей',
        'static/script.js': 'JavaScript файл'
    }
    
    print("\n" + "=" * 80)
    print("ПРОВЕРКА ФАЙЛОВ")
    print("=" * 80)
    
    for file_path, description in required_files.items():
        full_path = os.path.join(project_root, file_path)
        exists = os.path.exists(full_path)
        status = "✓ СУЩЕСТВУЕТ" if exists else "✗ ОТСУТСТВУЕТ"
        print(f"{status} - {description}: {file_path}")
        
        if exists:
            try:
                size = os.path.getsize(full_path)
                print(f"     Размер: {size} байт")
            except:
                print(f"     Не удалось получить размер")
    
    # Создаем пустые JSON файлы, если их нет
    json_files = [
        (TEMPLATES_FILE, 'Шаблоны инцидентов'),
        (LINKS_FILE, 'Шаблоны ссылок'),
    ]
    
    for file_path, description in json_files:
        if not os.path.exists(file_path):
            with open(file_path, 'w', encoding='utf-8') as f:
                json.dump([], f, ensure_ascii=False, indent=2)
            print(f"✓ СОЗДАН - {description}: {os.path.basename(file_path)}")
    
    
    print("\nДобавлен API для создания задач в Jira:")
    print("  • Эндпоинт: POST /api/create-jira-issue")
    print("  • Тестовый эндпоинт: GET /api/create-jira-issue/test")
    
    print("\n" + "=" * 80)
    print("СЕРВЕР ЗАПУЩЕН")
    print("=" * 80)
    print("Доступные адреса:")
    print("  • Главная страница:        http://127.0.0.1:5000/")
    print("  • Тестовая страница:       http://127.0.0.1:5000/test")
    print("  • Информация отладки:      http://127.0.0.1:5000/debug")
    print("  • API шаблонов:            http://127.0.0.1:5000/api/templates")
    print("  • API ссылок:              http://127.0.0.1:5000/api/links")
    print("  • API инцидентов:          http://127.0.0.1:5000/api/incidents")
    print("  • API создания инцидента:  http://127.0.0.1:5000/api/incidents/create")
    print("  • API Jira (тест):         http://127.0.0.1:5000/api/create-jira-issue/test")
    print("\nДля создания инцидента используйте POST запрос на /api/incidents/create")
    print("Для создания задачи в Jira используйте POST запрос на /api/create-jira-issue")
    print("Нажмите Ctrl+C для остановки сервера")
    print("=" * 80 + "\n")
    
    app.run(debug=True, host='0.0.0.0', port=5000)