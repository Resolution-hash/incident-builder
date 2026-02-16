document.addEventListener('DOMContentLoaded', function() {
    // Основные элементы
    const createTemplateBtn = document.getElementById('createTemplateBtn');
    const manageLinksBtn = document.getElementById('manageLinksBtn');
    const templateFormContainer = document.getElementById('templateFormContainer');
    const previewContainer = document.getElementById('previewContainer');
    const statusFormContainer = document.getElementById('statusFormContainer');
    const statusPreviewContainer = document.getElementById('statusPreviewContainer');
    const completeFormContainer = document.getElementById('completeFormContainer');
    const completePreviewContainer = document.getElementById('completePreviewContainer');
    const incidentDetailsContainer = document.getElementById('incidentDetailsContainer');
    const linksManagementContainer = document.getElementById('linksManagementContainer');
    const postmortemFormContainer = document.getElementById('postmortemFormContainer');
    const incidentForm = document.getElementById('incidentForm');
    const statusForm = document.getElementById('statusForm');
    const completeForm = document.getElementById('completeForm');
    const postmortemForm = document.getElementById('postmortemForm');
    const templatesList = document.getElementById('templatesList');
    const notification = document.getElementById('notification');
    const formTitle = document.getElementById('formTitle');
    const submitBtn = document.getElementById('submitBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const templateIdInput = document.getElementById('templateId');
    const closeLinksBtn = document.getElementById('closeLinksBtn');
    const copyTimelineBtn = document.getElementById('copyTimelineBtn');
    
    // Элементы для предпросмотра
    const previewMessage = document.getElementById('previewMessage');
    const confirmSendBtn = document.getElementById('confirmSendBtn');
    const editTemplateBtn = document.getElementById('editTemplateBtn');
    const copyMessageBtn = document.getElementById('copyMessageBtn');
    
    // Элементы для статуса
    const statusTemplateIdInput = document.getElementById('statusTemplateId');
    const statusProblemNameInput = document.getElementById('statusProblemName');
    const statusImpactInput = document.getElementById('statusImpact');
    const statusEstimatedResolutionInput = document.getElementById('statusEstimatedResolution');
    const statusDetailsInput = document.getElementById('statusDetails');
    const submitStatusBtn = document.getElementById('submitStatusBtn');
    const cancelStatusBtn = document.getElementById('cancelStatusBtn');
    const statusPreviewMessage = document.getElementById('statusPreviewMessage');
    const confirmStatusSendBtn = document.getElementById('confirmStatusSendBtn');
    const editStatusBtn = document.getElementById('editStatusBtn');
    const copyStatusMessageBtn = document.getElementById('copyStatusMessageBtn');
    
    // Элементы для завершения
    const completeTemplateIdInput = document.getElementById('completeTemplateId');
    const completeProblemNameInput = document.getElementById('completeProblemName');
    const completeImpactInput = document.getElementById('completeImpact');
    const completeDetailsInput = document.getElementById('completeDetails');
    const submitCompleteBtn = document.getElementById('submitCompleteBtn');
    const cancelCompleteBtn = document.getElementById('cancelCompleteBtn');
    const completePreviewMessage = document.getElementById('completePreviewMessage');
    const confirmCompleteSendBtn = document.getElementById('confirmCompleteSendBtn');
    const editCompleteBtn = document.getElementById('editCompleteBtn');
    const copyCompleteMessageBtn = document.getElementById('copyCompleteMessageBtn');
    
    // Элементы для деталей инцидента
    const closeDetailsBtn = document.getElementById('closeDetailsBtn');
    const statusUpdatesList = document.getElementById('statusUpdatesList');
    const sendStatusFromDetailsBtn = document.getElementById('sendStatusFromDetailsBtn');
    const completeFromDetailsBtn = document.getElementById('completeFromDetailsBtn');
    const editTemplateFromDetailsBtn = document.getElementById('editTemplateFromDetailsBtn');
    const createPostmortemBtn = document.getElementById('createPostmortemBtn');
    
    // Элементы для Postmortem
    const postmortemTemplateIdInput = document.getElementById('postmortemTemplateId');
    const postmortemCoordinatorSelect = document.getElementById('postmortemCoordinator');
    const postmortemCoordinatorCustom = document.getElementById('postmortemCoordinatorCustom');
    const postmortemAffectedGroupSelect = document.getElementById('postmortemAffectedGroup');
    const postmortemAffectedGroupCustom = document.getElementById('postmortemAffectedGroupCustom');
    const postmortemTicketsCountInput = document.getElementById('postmortemTicketsCount');
    const postmortemServiceNameInput = document.getElementById('postmortemServiceName');
    const postmortemRootCauseInput = document.getElementById('postmortemRootCause');
    const postmortemSolutionInput = document.getElementById('postmortemSolution');
    const cancelPostmortemBtn = document.getElementById('cancelPostmortemBtn');
    const copyPostmortemBtn = document.getElementById('copyPostmortemBtn');
    const openJiraBtn = document.getElementById('openJiraBtn');
    const createJiraCardBtn = document.getElementById('createJiraCardBtn');
    
    // Элементы для управления ссылками
    const linkNameInput = document.getElementById('linkName');
    const linkUrlInput = document.getElementById('linkUrl');
    const addLinkBtn = document.getElementById('addLinkBtn');
    const savedLinksList = document.getElementById('savedLinksList');
    const linkTemplatesSelect = document.getElementById('linkTemplates');
    
    // Элементы для создания инцидента
    const createIncidentModal = document.getElementById('createIncidentModal');
    const closeIncidentModal = document.getElementById('closeIncidentModal');
    const cancelIncidentBtn = document.getElementById('cancelIncidentBtn');
    const createIncidentBtn = document.getElementById('createIncidentBtn');
    const incidentSubjectInput = document.getElementById('incidentSubject');
    const incidentDescriptionInput = document.getElementById('incidentDescription');
    const incidentPreviewContent = document.getElementById('incidentPreviewContent');
    const incidentCheckboxToggle = document.getElementById('incidentCheckboxToggle');
    const incidentNumberInput = document.getElementById('incidentNumber');
    
    let templates = [];
    let linkTemplates = [];
    let isEditing = false;
    let currentIncidentId = null;
    let editingStatusId = null;
    let coordinators = [];
    let affectedGroups = [];
    
    // Флаг для отслеживания состояния чекбокса создания инцидента
    let shouldCreateIncident = false;
    
    // Основная ссылка Jazz по умолчанию (пустая строка)
    const DEFAULT_JAZZ_LINK = '';
    
    // Инициализация
    initializeApp();
    
    function initializeApp() {
        loadTemplates();
        loadLinkTemplates();
        loadCoordinators();
        loadAffectedGroups();
        
        // Инициализация кнопки создания карточки Jira
        if (createJiraCardBtn) {
            createJiraCardBtn.addEventListener('click', function() {
                createJiraCardForPostmortem();
            });
        }
        
        // Инициализация остальных кнопок
        initEventListeners();
    }
    
    function initEventListeners() {
        // Показать форму создания шаблона
        if (createTemplateBtn) {
            createTemplateBtn.addEventListener('click', function() {
                showTemplateForm();
                resetForm();
                isEditing = false;
                formTitle.textContent = 'Создание шаблона инцидента';
                submitBtn.textContent = 'Проверить и отправить';
                
                // Автоматически установить текущее время
                setCurrentDateTime();
            });
        }
        
        // Показать управление ссылками
        if (manageLinksBtn) {
            manageLinksBtn.addEventListener('click', function() {
                showLinksManagement();
            });
        }
        
        // Закрыть управление ссылками
        if (closeLinksBtn) {
            closeLinksBtn.addEventListener('click', function() {
                hideLinksManagement();
            });
        }
        
        // Обработка отправки формы инцидента (предпросмотр)
        if (incidentForm) {
            incidentForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (!validateForm()) {
                    return;
                }
                
                // Если чекбокс создания инцидента активен, показываем модальное окно создания инцидента
                if (shouldCreateIncident) {
                    showCreateIncidentModal(
                        document.getElementById('problemName').value,
                        document.getElementById('impact').value,
                        document.getElementById('incidentNumber').value
                    );
                } else {
                    // Иначе показываем стандартный предпросмотр
                    showPreview();
                }
            });
        }
        
        // Обработка отмены
        if (cancelBtn) {
            cancelBtn.addEventListener('click', function() {
                hideTemplateForm();
                resetForm();
            });
        }
        
        // Подтверждение отправки
        if (confirmSendBtn) {
            confirmSendBtn.addEventListener('click', async function() {
                if (isEditing) {
                    await updateTemplate();
                } else {
                    await createTemplate();
                }
            });
        }
        
        // Редактирование шаблона из предпросмотра
        if (editTemplateBtn) {
            editTemplateBtn.addEventListener('click', function() {
                showTemplateForm();
                hidePreview();
            });
        }
        
        // Копирование текста сообщения
        if (copyMessageBtn) {
            copyMessageBtn.addEventListener('click', function() {
                copyMessageToClipboard();
            });
        }
        
        // Обработка формы статуса
        if (statusForm) {
            statusForm.addEventListener('submit', function(e) {
                e.preventDefault();
                showStatusPreview();
            });
        }
        
        // Отмена статуса
        if (cancelStatusBtn) {
            cancelStatusBtn.addEventListener('click', function() {
                if (currentIncidentId) {
                    showIncidentDetails(currentIncidentId);
                } else {
                    hideStatusForm();
                }
                editingStatusId = null;
                submitStatusBtn.textContent = 'Проверить и отправить';
            });
        }
        
        // Подтверждение отправки статуса
        if (confirmStatusSendBtn) {
            confirmStatusSendBtn.addEventListener('click', async function() {
                if (editingStatusId) {
                    await updateStatus();
                } else {
                    await sendStatus();
                }
            });
        }
        
        // Редактирование статуса из предпросмотра
        if (editStatusBtn) {
            editStatusBtn.addEventListener('click', function() {
                showStatusForm();
                hideStatusPreview();
            });
        }
        
        // Копирование текста статуса
        if (copyStatusMessageBtn) {
            copyStatusMessageBtn.addEventListener('click', function() {
                copyStatusMessageToClipboard();
            });
        }
        
        // Обработка формы завершения
        if (completeForm) {
            completeForm.addEventListener('submit', function(e) {
                e.preventDefault();
                showCompletePreview();
            });
        }
        
        // Отмена завершения
        if (cancelCompleteBtn) {
            cancelCompleteBtn.addEventListener('click', function() {
                if (currentIncidentId) {
                    showIncidentDetails(currentIncidentId);
                } else {
                    hideCompleteForm();
                }
            });
        }
        
        // Подтверждение завершения
        if (confirmCompleteSendBtn) {
            confirmCompleteSendBtn.addEventListener('click', async function() {
                await completeIncident();
            });
        }
        
        // Редактирование завершения из предпросмотра
        if (editCompleteBtn) {
            editCompleteBtn.addEventListener('click', function() {
                showCompleteForm();
                hideCompletePreview();
            });
        }
        
        // Копирование текста завершения
        if (copyCompleteMessageBtn) {
            copyCompleteMessageBtn.addEventListener('click', function() {
                copyCompleteMessageToClipboard();
            });
        }
        
        // Закрытие деталей инцидента
        if (closeDetailsBtn) {
            closeDetailsBtn.addEventListener('click', function() {
                hideIncidentDetails();
            });
        }
        
        // Отправка статуса из деталей
        if (sendStatusFromDetailsBtn) {
            sendStatusFromDetailsBtn.addEventListener('click', function() {
                if (currentIncidentId) {
                    showStatusFormForTemplate(currentIncidentId);
                }
            });
        }
        
        // Завершение сбора из деталей
        if (completeFromDetailsBtn) {
            completeFromDetailsBtn.addEventListener('click', function() {
                if (currentIncidentId) {
                    showCompleteFormForTemplate(currentIncidentId);
                }
            });
        }
        
        // Редактирование шаблона из деталей
        if (editTemplateFromDetailsBtn) {
            editTemplateFromDetailsBtn.addEventListener('click', function() {
                if (currentIncidentId) {
                    editTemplate(currentIncidentId);
                }
            });
        }
        
        // Создание Postmortem из деталей
        if (createPostmortemBtn) {
            createPostmortemBtn.addEventListener('click', function() {
                if (currentIncidentId) {
                    showPostmortemFormForTemplate(currentIncidentId);
                }
            });
        }
        
        // Копирование хронологии инцидента
        if (copyTimelineBtn) {
            copyTimelineBtn.addEventListener('click', function() {
                copyTimelineToClipboard();
            });
        }
        
        // Добавление шаблона ссылки
        if (addLinkBtn) {
            addLinkBtn.addEventListener('click', async function() {
                await addLinkTemplate();
            });
        }
        
        // Обработка формы Postmortem - блокируем стандартную отправку
        if (postmortemForm) {
            postmortemForm.addEventListener('submit', function(e) {
                e.preventDefault();
            });
        }
        
        // Отмена Postmortem
        if (cancelPostmortemBtn) {
            cancelPostmortemBtn.addEventListener('click', function() {
                if (currentIncidentId) {
                    showIncidentDetails(currentIncidentId);
                } else {
                    hidePostmortemForm();
                }
            });
        }
        
        // Копирование Postmortem
        if (copyPostmortemBtn) {
            copyPostmortemBtn.addEventListener('click', function() {
                generateAndCopyPostmortem();
            });
        }
        
        // Открытие Jira
        if (openJiraBtn) {
            openJiraBtn.addEventListener('click', function() {
                openJiraForPostmortem();
            });
        }
        
        // Обработчики для кнопок времени
        document.querySelectorAll('.time-btn').forEach(button => {
            button.addEventListener('click', function() {
                const hours = parseInt(this.getAttribute('data-hours'));
                const targetInput = this.closest('.time-actions').querySelector('input[type="datetime-local"]');
                addHoursToTime(targetInput, hours);
            });
        });
        
        // Обработчик выбора шаблона ссылки - ИСПРАВЛЕН
        if (linkTemplatesSelect) {
            linkTemplatesSelect.addEventListener('change', function() {
                const selectedUrl = this.value;
                if (selectedUrl) {
                    // Ищем шаблон с таким URL
                    const selectedTemplate = linkTemplates.find(link => link.url === selectedUrl);
                    if (selectedTemplate) {
                        // Устанавливаем значение в поле Jazz ссылки
                        const jazzLinkInput = document.getElementById('jazzLink');
                        if (jazzLinkInput) {
                            jazzLinkInput.value = selectedTemplate.url;
                            
                            // Фокусируемся на следующем поле для удобства
                            const incidentNumberInput = document.getElementById('incidentNumber');
                            if (incidentNumberInput) {
                                incidentNumberInput.focus();
                            }
                        }
                    }
                } else {
                    // Если выбрано "Выберите шаблон...", очищаем поле
                    const jazzLinkInput = document.getElementById('jazzLink');
                    if (jazzLinkInput) {
                        jazzLinkInput.value = '';
                    }
                }
            });
        }
        
        // Обработчик для кастомного ввода координатора
        if (postmortemCoordinatorSelect) {
            postmortemCoordinatorSelect.addEventListener('change', function() {
                const customContainer = document.getElementById('coordinatorCustomContainer');
                if (customContainer) {
                    if (this.value === 'Ручное заполнение') {
                        customContainer.classList.remove('hidden');
                        if (postmortemCoordinatorCustom) {
                            postmortemCoordinatorCustom.focus();
                        }
                    } else {
                        customContainer.classList.add('hidden');
                        if (postmortemCoordinatorCustom) {
                            postmortemCoordinatorCustom.value = '';
                        }
                    }
                }
            });
        }
        
        // Обработчик для кастомного ввода группы пользователей
        if (postmortemAffectedGroupSelect) {
            postmortemAffectedGroupSelect.addEventListener('change', function() {
                const customContainer = document.getElementById('affectedGroupCustomContainer');
                if (customContainer) {
                    if (this.value === 'Ручное заполнение') {
                        customContainer.classList.remove('hidden');
                        if (postmortemAffectedGroupCustom) {
                            postmortemAffectedGroupCustom.focus();
                        }
                    } else {
                        customContainer.classList.add('hidden');
                        if (postmortemAffectedGroupCustom) {
                            postmortemAffectedGroupCustom.value = '';
                        }
                    }
                }
            });
        }
        
        // Обработчик для чекбокса создания инцидента - ИСПРАВЛЕНО
        if (incidentCheckboxToggle) {
            incidentCheckboxToggle.addEventListener('click', function() {
                shouldCreateIncident = !shouldCreateIncident;
                const incidentNumberInput = document.getElementById('incidentNumber');
                
                if (shouldCreateIncident) {
                    this.classList.add('checked');
                    this.title = "Инцедент будет создан";
                    
                    // Если инцидент будет создан, делаем поле необязательным
                    if (incidentNumberInput) {
                        incidentNumberInput.required = false;
                        incidentNumberInput.removeAttribute('required');
                        incidentNumberInput.placeholder = "Номер инцидента (необязательно)";
                    }
                } else {
                    this.classList.remove('checked');
                    this.title = "Создать инцидент";
                    
                    // Если инцидент не будет создан, делаем поле обязательным
                    if (incidentNumberInput) {
                        incidentNumberInput.required = true;
                        incidentNumberInput.setAttribute('required', 'required');
                        incidentNumberInput.placeholder = "Номер инцидента *";
                    }
                }
            });
        }
        
        // Обработчик для закрытия модального окна создания инцидента
        if (closeIncidentModal) {
            closeIncidentModal.addEventListener('click', function() {
                hideCreateIncidentModal();
                // После закрытия модального окна создания инцидента показываем предпросмотр шаблона
                showPreview();
            });
        }
        
        // Обработчик для отмены создания инцидента
        if (cancelIncidentBtn) {
            cancelIncidentBtn.addEventListener('click', function() {
                hideCreateIncidentModal();
                // После отмены создания инцидента показываем предпросмотр шаблона
                showPreview();
            });
        }
        
        // Обработчик для создания инцидента
        if (createIncidentBtn) {
            createIncidentBtn.addEventListener('click', async function() {
                await createIncident();
            });
        }
        
        // Обработка клавиши Escape для закрытия модального окна
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && createIncidentModal.style.display === 'flex') {
                hideCreateIncidentModal();
                // После закрытия модального окна создания инцидента показываем предпросмотр шаблона
                showPreview();
            }
        });
    }
    
    // Загрузка данных с сервера
    async function loadTemplates() {
        try {
            const response = await fetch('/api/templates');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            templates = await response.json();
            updateTemplatesList();
        } catch (error) {
            console.error('Ошибка загрузки шаблонов:', error);
            showNotification('Ошибка загрузки шаблонов', 'error');
            // Показываем демо-данные для тестирования
            templates = getDemoTemplates();
            updateTemplatesList();
        }
    }
    
    async function loadLinkTemplates() {
        try {
            const response = await fetch('/api/links');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            linkTemplates = await response.json();
            updateSavedLinksList();
            updateLinkTemplatesSelect();
        } catch (error) {
            console.error('Ошибка загрузки шаблонов ссылок:', error);
            showNotification('Ошибка загрузки шаблонов ссылок', 'error');
            // Показываем демо-данные для тестирования
            linkTemplates = getDemoLinks();
            updateSavedLinksList();
            updateLinkTemplatesSelect();
        }
    }
    
    async function loadCoordinators() {
        try {
            const response = await fetch('/api/data/coordinators');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            coordinators = await response.json();
            populatePostmortemSelects();
        } catch (error) {
            console.error('Ошибка загрузки координаторов:', error);
            showNotification('Ошибка загрузки координаторов', 'error');
            // Показываем демо-данные для тестирования
            coordinators = ['Лидер ДС', 'Администратор', 'Команда сервиса', 'Лидер команды', 'Ручное заполнение'];
            populatePostmortemSelects();
        }
    }
    
    async function loadAffectedGroups() {
        try {
            const response = await fetch('/api/data/affected-groups');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            affectedGroups = await response.json();
            populatePostmortemSelects();
        } catch (error) {
            console.error('Ошибка загрузки групп пользователей:', error);
            showNotification('Ошибка загрузки групп пользователей', 'error');
            // Показываем демо-данные для тестирования
            affectedGroups = ['Все сотрудники', 'ПрофПользователи', 'Администраторы', 'Ручное заполнение'];
            populatePostmortemSelects();
        }
    }
    
    // Демо-данные для тестирования
    function getDemoTemplates() {
        return [
            {
                id: 'demo-1',
                problemName: 'Не работает система мониторинга',
                impact: 'Невозможно отслеживать статус систем',
                startTime: '2024-01-15T10:00',
                estimatedResolution: '2024-01-15T12:00',
                incidentNumber: 'IM-2024-001',
                jazzLink: 'https://jazz.example.com/meeting/123',
                timestamp: '15.01.2024, 10:00:00',
                displayTimestamp: '10:00 15.01.2024',
                status: 'active',
                statusUpdates: []
            },
            {
                id: 'demo-2',
                problemName: 'Ошибка авторизации в CRM',
                impact: 'Сотрудники не могут войти в систему',
                startTime: '2024-01-14T14:30',
                estimatedResolution: '2024-01-14T16:30',
                incidentNumber: 'IM-2024-002',
                jazzLink: 'https://jazz.example.com/meeting/456',
                timestamp: '14.01.2024, 14:30:00',
                displayTimestamp: '14:30 14.01.2024',
                status: 'completed',
                statusUpdates: [
                    {
                        id: 'status-1',
                        templateId: 'demo-2',
                        problemName: 'Ошибка авторизации в CRM',
                        impact: 'Частичное восстановление работы',
                        estimatedResolution: '2024-01-14T15:30',
                        details: 'Восстановлен доступ для 80% пользователей',
                        timestamp: '14.01.2024, 15:00:00',
                        displayTimestamp: '15:00 14.01.2024',
                        type: 'status'
                    }
                ]
            }
        ];
    }
    
    function getDemoLinks() {
        return [
            {
                id: 'link-1',
                name: 'Основная комната Jazz',
                url: 'https://jazz.example.com/main-room'
            },
            {
                id: 'link-2',
                name: 'Комната для экстренных случаев',
                url: 'https://jazz.example.com/emergency'
            }
        ];
    }
    
    // Заполнение селектов для Postmortem
    function populatePostmortemSelects() {
        if (!postmortemCoordinatorSelect || !postmortemAffectedGroupSelect) return;
        
        // Заполняем координаторов
        postmortemCoordinatorSelect.innerHTML = '<option value="">Выберите координатора...</option>';
        coordinators.forEach(coordinator => {
            const option = document.createElement('option');
            option.value = coordinator;
            option.textContent = coordinator;
            postmortemCoordinatorSelect.appendChild(option);
        });
        
        // Заполняем группы пользователей
        postmortemAffectedGroupSelect.innerHTML = '<option value="">Выберите группу...</option>';
        affectedGroups.forEach(group => {
            const option = document.createElement('option');
            option.value = group;
            option.textContent = group;
            postmortemAffectedGroupSelect.appendChild(option);
        });
    }
    
    // Функции для работы с инцидентами
    function validateForm() {
        const problemName = document.getElementById('problemName');
        const impact = document.getElementById('impact');
        const startTime = document.getElementById('startTime');
        const estimatedResolution = document.getElementById('estimatedResolution');
        const incidentNumber = document.getElementById('incidentNumber');
        
        if (!problemName || !impact || !startTime || !estimatedResolution || !incidentNumber) {
            showNotification('Некоторые поля формы не найдены', 'error');
            return false;
        }
        
        // Проверяем обязательные поля (problemName, impact, startTime, estimatedResolution всегда обязательны)
        if (!problemName.value || !impact.value || !startTime.value || !estimatedResolution.value) {
            showNotification('Пожалуйста, заполните все обязательные поля', 'error');
            return false;
        }
        
        // Проверяем поле incidentNumber только если чекбокс создания инцидента не нажат
        if (!shouldCreateIncident && (!incidentNumber.value || incidentNumber.value.trim() === '')) {
            showNotification('Пожалуйста, введите номер инцидента', 'error');
            incidentNumber.focus();
            return false;
        }
        
        return true;
    }
    
    async function createTemplate() {
        const problemName = document.getElementById('problemName').value;
        const impact = document.getElementById('impact').value;
        const startTime = document.getElementById('startTime').value;
        const estimatedResolution = document.getElementById('estimatedResolution').value;
        const incidentNumber = document.getElementById('incidentNumber').value;
        const jazzLink = document.getElementById('jazzLink').value || '';
        
        const templateData = {
            problemName: problemName,
            impact: impact,
            startTime: startTime,
            estimatedResolution: estimatedResolution,
            incidentNumber: incidentNumber,
            jazzLink: jazzLink
        };
        
        try {
            const response = await fetch('/api/templates', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(templateData)
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            
            if (result.success) {
                await loadTemplates();
                hidePreview();
                resetForm();
                showNotification('Шаблон инцидента успешно создан', 'success');
            } else {
                showNotification('Ошибка при создании шаблона', 'error');
            }
        } catch (error) {
            console.error('Ошибка создания шаблона:', error);
            showNotification(`Ошибка при создании шаблона: ${error.message}`, 'error');
        }
    }
    
    async function updateTemplate() {
        const templateId = templateIdInput.value;
        const problemName = document.getElementById('problemName').value;
        const impact = document.getElementById('impact').value;
        const startTime = document.getElementById('startTime').value;
        const estimatedResolution = document.getElementById('estimatedResolution').value;
        const incidentNumber = document.getElementById('incidentNumber').value;
        const jazzLink = document.getElementById('jazzLink').value || '';
        
        const templateData = {
            problemName: problemName,
            impact: impact,
            startTime: startTime,
            estimatedResolution: estimatedResolution,
            incidentNumber: incidentNumber,
            jazzLink: jazzLink
        };
        
        try {
            const response = await fetch(`/api/templates/${templateId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(templateData)
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            
            if (result.success) {
                await loadTemplates();
                hidePreview();
                showNotification('Шаблон инцидента успешно обновлен', 'success');
                
                // Если мы в деталях инцидента, обновляем видимость кнопок
                if (currentIncidentId === templateId) {
                    const updatedTemplate = templates.find(t => t.id === templateId);
                    if (updatedTemplate) {
                        updateDetailsActionsVisibility(updatedTemplate.status);
                    }
                }
            } else {
                showNotification('Ошибка при обновлении шаблона', 'error');
            }
        } catch (error) {
            console.error('Ошибка обновления шаблона:', error);
            showNotification(`Ошибка при обновлении шаблона: ${error.message}`, 'error');
        }
    }
    
    // Показать модальное окно создания инцидента
    function showCreateIncidentModal(problemName, impact, incidentNumber) {
        // Сначала скрываем форму создания шаблона
        hideTemplateForm();
        
        // Заполняем предварительный просмотр
        const previewHtml = `
            <strong>Проблема:</strong> ${problemName}<br>
            <strong>Влияние:</strong> ${impact}<br>
            <strong>Номер инцидента:</strong> ${incidentNumber}
        `;
        
        if (incidentPreviewContent) {
            incidentPreviewContent.innerHTML = previewHtml;
        }
        
        // Устанавливаем тему инцидента по умолчанию
        if (incidentSubjectInput) {
            incidentSubjectInput.value = problemName;
        }
        
        // Устанавливаем описание по умолчанию
        if (incidentDescriptionInput) {
            incidentDescriptionInput.value = problemName;
        }
        
        // Показываем модальное окно
        if (createIncidentModal) {
            createIncidentModal.style.display = 'flex';
        }
    }
    
    // Скрыть модальное окно создания инцидента
    function hideCreateIncidentModal() {
        if (createIncidentModal) {
            createIncidentModal.style.display = 'none';
        }
        
        // Очищаем поля
        if (incidentSubjectInput) incidentSubjectInput.value = '';
        if (incidentDescriptionInput) incidentDescriptionInput.value = '';
    }
    
    // Создать инцидент
    async function createIncident() {
        const subject = incidentSubjectInput ? incidentSubjectInput.value : '';
        const description = incidentDescriptionInput ? incidentDescriptionInput.value : '';
        
        if (!subject.trim()) {
            showNotification('Пожалуйста, введите тему инцидента', 'error');
            return;
        }
        
        // Формируем данные для создания инцидента в формате из примера
        const incidentData = {
            title: subject, // Используем subject как title
            problemUrl: description, // Используем description как problemUrl
            state: "OPEN",
            hpsmService: "",
            hpsmAssignmentGroup: ""
        };
        
        try {
            // Отправляем запрос на эндпоинт createIncident
            const response = await fetch('/api/incidents/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(incidentData)
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            
            if (result.success) {
                // Скрываем модальное окно и показываем уведомление
                hideCreateIncidentModal();
                showNotification('Карточка инцидента успешно создана', 'success');
                
                // После создания инцидента показываем предпросмотр шаблона
                showPreview();
            } else {
                showNotification('Ошибка при создании инцидента', 'error');
                // В случае ошибки все равно показываем предпросмотр шаблона
                showPreview();
            }
        } catch (error) {
            console.error('Ошибка создания инцидента:', error);
            showNotification(`Ошибка при создании инцидента: ${error.message}`, 'error');
            // В случае ошибки все равно показываем предпросмотр шаблона
            showPreview();
        }
    }
    
    async function sendStatus() {
        const templateId = statusTemplateIdInput.value;
        const problemName = statusProblemNameInput.value;
        const impact = statusImpactInput.value;
        const estimatedResolution = statusEstimatedResolutionInput.value;
        const details = statusDetailsInput.value;
        
        const statusData = {
            problemName: problemName,
            impact: impact,
            estimatedResolution: estimatedResolution,
            details: details
        };
        
        try {
            const response = await fetch(`/api/templates/${templateId}/status`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(statusData)
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            
            if (result.success) {
                await loadTemplates();
                hideStatusPreview();
                
                // Обновляем детали инцидента вместо закрытия
                if (currentIncidentId === templateId) {
                    const updatedTemplate = templates.find(t => t.id === templateId);
                    if (updatedTemplate) {
                        updateStatusUpdatesList(updatedTemplate.statusUpdates);
                    }
                    showNotification('Статус инцидента успешно отправлен', 'success');
                    // Возвращаемся к деталям инцидента
                    showIncidentDetailsContainer();
                } else {
                    showNotification('Статус инцидента успешно отправлен', 'success');
                }
            } else {
                showNotification('Ошибка при отправке статуса', 'error');
            }
        } catch (error) {
            console.error('Ошибка отправки статуса:', error);
            showNotification(`Ошибка при отправке статуса: ${error.message}`, 'error');
        }
    }
    
    async function updateStatus() {
        const templateId = statusTemplateIdInput.value;
        const problemName = statusProblemNameInput.value;
        const impact = statusImpactInput.value;
        const estimatedResolution = statusEstimatedResolutionInput.value;
        const details = statusDetailsInput.value;
        
        const statusData = {
            problemName: problemName,
            impact: impact,
            estimatedResolution: estimatedResolution,
            details: details
        };
        
        try {
            const response = await fetch(`/api/templates/${templateId}/status/${editingStatusId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(statusData)
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            
            if (result.success) {
                await loadTemplates();
                hideStatusPreview();
                editingStatusId = null;
                submitStatusBtn.textContent = 'Проверить и отправить';
                
                // Обновляем детали инцидента вместо закрытия
                if (currentIncidentId === templateId) {
                    const updatedTemplate = templates.find(t => t.id === templateId);
                    if (updatedTemplate) {
                        updateStatusUpdatesList(updatedTemplate.statusUpdates);
                    }
                    showNotification('Статус инцидента успешно обновлен', 'success');
                    // Возвращаемся к деталям инцидента
                    showIncidentDetailsContainer();
                } else {
                    showNotification('Статус инцидента успешно обновлен', 'success');
                }
            } else {
                showNotification('Ошибка при обновлении статуса', 'error');
            }
        } catch (error) {
            console.error('Ошибка обновления статуса:', error);
            showNotification(`Ошибка при обновлении статуса: ${error.message}`, 'error');
        }
    }
    
    async function completeIncident() {
        const templateId = completeTemplateIdInput.value;
        const problemName = completeProblemNameInput.value;
        const impact = completeImpactInput.value;
        const details = completeDetailsInput.value;
        
        const completionData = {
            problemName: problemName,
            impact: impact,
            details: details
        };
        
        try {
            const response = await fetch(`/api/templates/${templateId}/complete`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(completionData)
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            
            if (result.success) {
                await loadTemplates();
                hideCompletePreview();
                
                // Обновляем детали инцидента вместо закрытия
                if (currentIncidentId === templateId) {
                    const updatedTemplate = templates.find(t => t.id === templateId);
                    if (updatedTemplate) {
                        updateStatusUpdatesList(updatedTemplate.statusUpdates);
                        updateDetailsActionsVisibility(updatedTemplate.status);
                    }
                    showNotification('Сбор по инциденту завершен', 'success');
                    // Возвращаемся к деталям инцидента
                    showIncidentDetailsContainer();
                } else {
                    showNotification('Сбор по инциденту завершен', 'success');
                }
            } else {
                showNotification('Ошибка при завершении инцидента', 'error');
            }
        } catch (error) {
            console.error('Ошибка завершения инцидента:', error);
            showNotification(`Ошибка при завершении инцидента: ${error.message}`, 'error');
        }
    }
    
    async function addLinkTemplate() {
        const name = linkNameInput.value.trim();
        const url = linkUrlInput.value.trim();
        
        if (!name || !url) {
            showNotification('Пожалуйста, заполните название и URL ссылки', 'error');
            return;
        }
        
        // Проверяем, существует ли уже такая ссылка
        const existingLink = linkTemplates.find(link => 
            link.name === name || link.url === url
        );
        
        if (existingLink) {
            showNotification('Шаблон с таким названием или URL уже существует', 'error');
            return;
        }
        
        const linkData = {
            name: name,
            url: url
        };
        
        try {
            const response = await fetch('/api/links', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(linkData)
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            
            if (result.success) {
                await loadLinkTemplates(); // Перезагружаем список
                
                linkNameInput.value = '';
                linkUrlInput.value = '';
                
                // Автоматически выбираем только что добавленный шаблон
                setTimeout(() => {
                    if (linkTemplatesSelect) {
                        const newLink = result.link || linkTemplates.find(link => link.url === url);
                        if (newLink) {
                            linkTemplatesSelect.value = newLink.url;
                            // Триггерим событие change
                            linkTemplatesSelect.dispatchEvent(new Event('change'));
                        }
                    }
                }, 100);
                
                showNotification('Шаблон ссылки успешно добавлен', 'success');
            } else {
                showNotification('Ошибка при добавлении шаблона ссылки', 'error');
            }
        } catch (error) {
            console.error('Ошибка добавления шаблона ссылки:', error);
            showNotification(`Ошибка при добавлении шаблона ссылки: ${error.message}`, 'error');
        }
    }
    
    async function createJiraIssue(issueData) {
        try {
            const response = await fetch('/api/create-jira-issue', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(issueData)
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('Ошибка создания задачи в Jira:', error);
            throw error;
        }
    }
    
    // Функция для копирования хронологии
    function copyTimelineToClipboard() {
        if (!currentIncidentId) {
            showNotification('Не выбран инцидент', 'error');
            return;
        }
        
        const template = templates.find(t => t.id === currentIncidentId);
        if (!template) {
            showNotification('Шаблон инцидента не найден', 'error');
            return;
        }
        
        let timelineText = formatTimeline(template);
        
        // Копируем в буфер обмена
        navigator.clipboard.writeText(timelineText).then(function() {
            showNotification('Хронология скопирована в буфер обмена', 'success');
        }).catch(function(err) {
            // Fallback для старых браузеров
            const textArea = document.createElement('textarea');
            textArea.value = timelineText;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                showNotification('Хронология скопирована в буфер обмена', 'success');
            } catch (err) {
                showNotification('Не удалось скопировать хронологию', 'error');
            }
            document.body.removeChild(textArea);
        });
    }
    
    // Форматирование хронологии
    function formatTimeline(template) {
        let timeline = [];
        
        // Добавляем время создания основного сообщения
        if (template.timestamp) {
            const creationTime = parseDate(template.timestamp);
            timeline.push({
                time: creationTime,
                text: `Создан инцидент, собран jazz`,
                isMain: true,
                sortTime: creationTime.getTime()
            });
        }
        
        // Добавляем все статусы
        if (template.statusUpdates && template.statusUpdates.length > 0) {
            template.statusUpdates.forEach(update => {
                if (update.timestamp) {
                    const updateTime = parseDate(update.timestamp);
                    let text = '';
                    
                    if (update.type === 'completion') {
                        text = update.details || 'Инцидент завершен';
                    } else {
                        text = update.details || 'Обновлен статус инцидента';
                    }
                    
                    timeline.push({
                        time: updateTime,
                        text: text,
                        isMain: false,
                        sortTime: updateTime.getTime()
                    });
                }
            });
        }
        
        // Сортируем по времени (возрастание - от самого раннего к самому позднему)
        timeline.sort((a, b) => a.sortTime - b.sortTime);
        
        // Форматируем в текст
        let result = '';
        timeline.forEach(item => {
            const timeStr = formatTimeForTimeline(item.time);
            result += `${timeStr} ${item.text}\n`;
        });
        
        return result.trim();
    }
    
    // Форматирование времени для хронологии (ЧЧ:ММ)
    function formatTimeForTimeline(date) {
        if (!date || isNaN(date.getTime())) {
            return '??:??';
        }
        
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${hours}:${minutes}`;
    }
    
    // Функция для экранирования HTML
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    // Универсальная функция для копирования текста
    function copyTextToClipboard(text) {
        navigator.clipboard.writeText(text).then(function() {
            showNotification('Текст скопирован в буфер обмена', 'success');
        }).catch(function(err) {
            // Fallback для старых браузеров
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                showNotification('Текст скопирован в буфер обмена', 'success');
            } catch (err) {
                showNotification('Не удалось скопировать текст', 'error');
            }
            document.body.removeChild(textArea);
        });
    }
    
    // Функции для работы с Postmortem
    function showPostmortemFormForTemplate(id) {
        const template = templates.find(t => t.id === id);
        if (template) {
            postmortemTemplateIdInput.value = template.id;
            
            // Очищаем все поля для ручного заполнения
            if (postmortemCoordinatorSelect) {
                postmortemCoordinatorSelect.value = '';
            }
            if (postmortemCoordinatorCustom) {
                postmortemCoordinatorCustom.value = '';
            }
            const coordinatorCustomContainer = document.getElementById('coordinatorCustomContainer');
            if (coordinatorCustomContainer) {
                coordinatorCustomContainer.classList.add('hidden');
            }
            
            if (postmortemAffectedGroupSelect) {
                postmortemAffectedGroupSelect.value = '';
            }
            if (postmortemAffectedGroupCustom) {
                postmortemAffectedGroupCustom.value = '';
            }
            const affectedGroupCustomContainer = document.getElementById('affectedGroupCustomContainer');
            if (affectedGroupCustomContainer) {
                affectedGroupCustomContainer.classList.add('hidden');
            }
            
            if (postmortemTicketsCountInput) {
                postmortemTicketsCountInput.value = '';
            }
            if (postmortemServiceNameInput) {
                postmortemServiceNameInput.value = '';
            }
            if (postmortemRootCauseInput) {
                postmortemRootCauseInput.value = '';
            }
            if (postmortemSolutionInput) {
                postmortemSolutionInput.value = '';
            }
            
            showPostmortemForm();
        }
    }
    
    function generateAndCopyPostmortem() {
        const templateId = postmortemTemplateIdInput.value;
        const template = templates.find(t => t.id === templateId);
        
        if (!template) {
            showNotification('Шаблон инцидента не найден', 'error');
            return;
        }
        
        // Проверяем обязательные поля
        if (!postmortemCoordinatorSelect || !postmortemAffectedGroupSelect || 
            !postmortemTicketsCountInput || !postmortemServiceNameInput || 
            !postmortemRootCauseInput || !postmortemSolutionInput) {
            showNotification('Не все поля формы Postmortem найдены', 'error');
            return;
        }
        
        if (!postmortemCoordinatorSelect.value || !postmortemAffectedGroupSelect.value || 
            !postmortemTicketsCountInput.value || !postmortemServiceNameInput.value || 
            !postmortemRootCauseInput.value || !postmortemSolutionInput.value) {
            showNotification('Пожалуйста, заполните все обязательные поля', 'error');
            return;
        }
        
        // Получаем значения из формы
        let coordinator = postmortemCoordinatorSelect.value;
        let affectedGroup = postmortemAffectedGroupSelect.value;
        const ticketsCount = postmortemTicketsCountInput.value;
        const serviceName = postmortemServiceNameInput.value;
        const rootCause = postmortemRootCauseInput.value;
        const solution = postmortemSolutionInput.value;
        
        // Если выбрано ручное заполнение для координатора, берем значение из кастомного поля
        if (coordinator === 'Ручное заполнение' && postmortemCoordinatorCustom) {
            coordinator = postmortemCoordinatorCustom.value.trim() || coordinator;
        }
        
        // Если выбрано ручное заполнение для группы пользователей, берем значение из кастомного поля
        if (affectedGroup === 'Ручное заполнение' && postmortemAffectedGroupCustom) {
            affectedGroup = postmortemAffectedGroupCustom.value.trim() || affectedGroup;
        }
        
        // Получаем хронологию
        const timeline = formatTimeline(template);
        
        // Формируем строку таблицы для Confluence
        const tableRow = generateTableRowForConfluence(template, ticketsCount, serviceName,  solution, rootCause);
        
        // Формируем Postmortem сообщение с заголовком "ЧекЛист протокола:"
        const postmortemMessage = `ЧекЛист протокола: 
|1|Номер инцидента|ДС|${template.incidentNumber}|
|2|Координатор инцидента|Координатор инцидента|${coordinator}|
|3|На какую группу сотрудников повлиял инцидент?|Администратор|${affectedGroup}|
|4|Какое количество обращений?|2L|${ticketsCount}|
|5|Как выражалась проблема?|Администратор|${template.problemName}|
|6|Техническое название сервиса?|Команда сервиса|${serviceName}|
|7|Причина возникновения инцидента?|Команда сервиса|${rootCause}|
|8|Действия для решения инцидента? WA?|Команда сервиса / SRE|${solution}|
|9|Хронология инцидента|ДС|${timeline}|
|10|Рекомендации|Координатор инцидента|Рекомендации формирования поручений|`;
        
        // Формируем полное сообщение для копирования в правильном формате:
        // 1. Строка таблицы для Confluence
        // 2. Отступ (пустая строка)
        // 3. Postmortem сообщение
        const fullMessage = `${tableRow}\n\n${postmortemMessage}`;
        
        // Копируем в буфер обмена
        copyTextToClipboard(fullMessage);
        
        // Показываем уведомление
        showNotification('Полный шаблон Postmortem с данными таблицы скопирован в буфер обмена', 'success');
    }
    
    // Генерация строки таблицы для Confluence
    function generateTableRowForConfluence(template, ticketsCount, serviceName, solution, rootCause) {
        // Получаем данные из шаблона инцидента
        const startTime = parseDate(template.startTime);
        const estimatedResolution = parseDate(template.estimatedResolution);
        
        // Форматируем дату для таблицы (ДД.ММ.ГГГГ)
        const formattedDate = startTime ? 
            `${String(startTime.getDate()).padStart(2, '0')}.${String(startTime.getMonth() + 1).padStart(2, '0')}.${startTime.getFullYear()}` : 
            'ДД.ММ.ГГГГ';
        
        // Форматируем время начала (ЧЧ:ММ)
        const formattedStartTime = startTime ? 
            `${String(startTime.getHours()).padStart(2, '0')}:${String(startTime.getMinutes()).padStart(2, '0')}` : 
            'ЧЧ:ММ';
        
        // Форматируем время окончания (ЧЧ:ММ)
        const formattedEndTime = estimatedResolution ? 
            `${String(estimatedResolution.getHours()).padStart(2, '0')}:${String(estimatedResolution.getMinutes()).padStart(2, '0')}` : 
            'ЧЧ:ММ';
        
        // Рассчитываем продолжительность
        let duration = 'N мин';
        if (startTime && estimatedResolution) {
            const durationMs = estimatedResolution.getTime() - startTime.getTime();
            const durationMinutes = Math.round(durationMs / (1000 * 60));
            if (durationMinutes > 0) {
                duration = `${durationMinutes} мин`;
            }
        }
        
        // Формируем описание проблемы с влиянием
        const problemDescription = `${template.problemName}`;
        
        // Форматируем номер инцидента
        const incidentNumber = template.incidentNumber || '';
        
        // Формируем строку таблицы
        const tableRow = `|Sigma|ПРОМ|${formattedDate}|-|${formattedStartTime}|${formattedEndTime}|${duration}|${ticketsCount}|${problemDescription}|-|${serviceName}|${incidentNumber}|-|${solution}|${rootCause}|-|В работе|`;
        
        return tableRow;
    }
    
    function openJiraForPostmortem() {
        // Фиксированная ссылка на создание Postmortem в Jira
        const jiraLink = "https://jira.sberbank.ru/CreateIssueDetails!init.jspa?pid=427100&issuetype=10000&customfield_19100=43207&assignee=-1&priority=4&security=12301&customfield_10007=%D0%9D%D0%BE%D0%BC%D0%B5%D1%80+%D0%B8%D0%BD%D1%86%D0%B8%D0%B4%D0%B5%D0%BD%D1%82%D0%B0&summary=%D0%9D%D0%BE%D0%BC%D0%B5%D1%80+%D0%B8%D0%BD%D1%86%D0%B8%D0%B4%D0%B0%D0%BD%D1%82%D0%B0&description=%D0%A7%D0%B5%D0%BA%D0%9B%D0%B8%D1%81%D1%82%20%D0%BF%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB%D0%B0%3A%20%0A%7C%7C%E2%84%96%7C%7C%D0%9F%D1%83%D0%BD%D0%BA%D1%82%20%D0%B7%D0%B0%D0%BF%D0%BE%D0%BB%D0%BD%D0%B5%D0%BD%D0%B8%D1%8F%7C%7C%D0%9E%D1%82%D0%B2%D0%B5%D1%82%D1%81%D1%82%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9%7C%7C%D0%9A%D0%BE%D0%BC%D0%BC%D0%B5%D0%BD%D0%B0%D1%80%D0%B8%D0%B8%7C%7C%0A%7C1%7C%D0%9D%D0%BE%D0%BC%D0%B5%D1%80%20%D0%B8%D0%BD%D1%86%D0%B8%D0%B4%D0%B5%D0%BD%D1%82%D0%B0%7C%D0%94%D0%A1%7CIMXXXXXXXXXX%7C%0A%7C2%7C%D0%9A%D0%BE%D0%BE%D1%80%D0%B4%D0%B8%D0%BD%D0%B0%D1%82%D0%BE%D1%80%20%D0%B8%D0%BD%D1%86%D0%B8%D0%B4%D0%B0%D0%BD%D1%82%D0%B0%7C%D0%9A%D0%BE%D0%BE%D1%80%D0%B4%D0%B8%D0%BD%D0%B0%D1%82%D0%BE%D1%80%20%D0%B8%D0%BD%D1%86%D0%B8%D0%B4%D0%B0%D0%BD%D1%82%D0%B0%7C%D0%9B%D0%B8%D0%B4%20%D0%94%D0%A1%2C%20%D0%90%D0%B4%D0%BC%D0%B8%D0%BD%D0%B8%D1%81%D1%82%D1%80%D0%B0%D1%82%D0%BE%D1%80%2C%20%D0%9B%D0%B8%D0%B4%20%D0%BA%D0%BE%D0%BC%D0%B0%D0%BD%D0%B4%D1%8B%7C%0A%7C3%7C%D0%9D%D0%B0%20%D0%BA%D0%B0%D0%BA%D1%83%D1%8E%20%D0%B3%D1%80%D1%83%D0%BF%D0%BF%D1%83%20%D1%81%D0%BE%D1%82%D1%80%D1%83%D0%B4%D0%BD%D0%B8%D0%BA%D0%BE%D0%B2%20%D0%BF%D0%BE%D0%B2%D0%BB%D0%B8%D1%8F%D0%BB%20%D0%B8%D0%BD%D1%86%D0%B8%D0%B4%D0%B0%D0%BD%D1%82%3F%7C%D0%90%D0%B4%D0%BC%D0%B8%D0%BD%D0%B8%D1%81%D1%82%D1%80%D0%B0%D1%82%D0%BE%D1%80%7C%D0%92%D1%81%D0%B5%20%D1%81%D0%BE%D1%82%D1%80%D1%83%D0%B4%D0%BD%D0%B8%D0%BA%D0%B8%2C%20%D0%9F%D1%80%D0%BE%D1%84%D0%9F%D0%BE%D0%BB%D1%8C%D0%B7%D0%BE%D0%B2%D0%B0%D1%82%D0%B5%D0%BB%D0%B8%2C%20%D0%B1%D0%B5%D0%B7%20%D0%B2%D0%BB%D0%B8%D1%8F%D0%BD%D0%B8%D1%8F%3F%7C%0A%7C4%7C%D0%9A%D0%B0%D0%BA%D0%BE%D0%B5%20%D0%BA%D0%BE%D0%BB%D0%B8%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%BE%20%D0%BE%D0%B1%D1%80%D0%B1%D1%89%D0%B5%D0%BD%D0%B8%D0%B9%3F%7C2L%7C1%2C%2010%2C%20200%D0%BA%2C%20%D0%B1%D0%B5%D0%B7%20%D0%BE%D0%B1%D1%80%D0%B1%D1%89%D0%B5%D0%BD%D0%B8%D0%B9%7C%0A%7C5%7C%D0%9A%D0%B0%D0%BA%20%D0%B2%D1%8B%D1%80%D0%B0%D0%B6%D0%B0%D0%BB%D0%B0%D1%81%D1%8C%20%D0%BF%D1%80%D0%BE%D0%B1%D0%BB%D0%B5%D0%BD%D0%B0%3F%7C%D0%90%D0%B4%D0%BC%D0%B8%D0%BD%D0%B8%D1%81%D1%82%D1%80%D0%B0%D1%82%D0%BE%D1%80%7C%D0%9E%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%B8%D0%B5%20%D0%BF%D1%80%D0%BE%D0%B1%D0%BB%D0%B5%D0%BD%D1%8B%7C%0A%7C6%7C%D0%A2%D0%B5%D1%85%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B5%20%D0%BD%D0%B0%D0%B7%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20%D1%81%D0%B5%D1%80%D0%B2%D0%B8%D1%81%D0%B0%3F%7C%D0%9A%D0%BE%D0%BC%D0%B0%D0%BD%D0%B4%D0%B0%20%D1%81%D0%B5%D1%80%D0%B2%D0%B8%D1%81%D0%B0%7Cservice%7C%0A%7C7%7C%D0%9F%D1%80%D0%B8%D1%87%D0%B8%D0%BD%D0%B0%20%D0%B2%D0%BE%D0%B7%D0%BD%D0%B8%D0%BA%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%B8%D0%BD%D1%86%D0%B8%D0%B4%D0%B0%D0%BD%D1%82%D0%B0%3F%7C%D0%9A%D0%BE%D0%BC%D0%B0%D0%BD%D0%B4%D0%B0%20%D1%81%D0%B5%D1%80%D0%B2%D0%B8%D1%81%D0%B0%7C%D0%9D%D0%B5%D0%B4%D0%BE%D1%81%D1%82%D0%B0%D1%82%D0%BE%D1%87%D0%BD%D0%BE%D0%B5%20%D0%9D%D0%A2%3F%20%D0%92%20%D1%85%D0%BE%D0%B4%D0%B5%20%D1%80%D0%B5%D0%BB%D0%B8%D0%B7%D0%B0%20%D0%B7%D0%B0%D0%BD%D0%B5%D1%81%D0%BB%D0%B8%20%D0%BD%D0%B5%D0%BA%D0%BE%D1%80%D1%80%D0%B5%D0%BA%D1%82%D0%BD%D1%83%D1%8E%20%D1%84%D1%83%D0%BD%D0%BA%D1%86%D0%B8%D1%8E%3F%20%D0%98%D0%B7%D0%BC%D0%B5%D0%BD%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%BD%D0%B0%20%D1%81%D1%82%D0%BE%D1%80%D0%BE%D0%BD%D0%B5%20%D0%B8%D0%BD%D1%82%D0%B5%D0%B3%D1%80%D0%B0%D1%86%D0%B8%D0%B8%3F%20%0A%D0%9E%D0%BF%D0%B8%D1%81%D0%B8%D0%B2%D0%B0%D0%B5%D1%82%D1%81%D1%8F%20%D0%BF%D0%BE%D0%B4%D1%80%D0%BE%D0%B1%D0%BD%D0%BE%20%D1%81%20%D1%83%D0%BA%D0%B0%D0%B7%D0%B0%D0%BD%D0%B8%D0%B5%D0%BC%20%D0%A2%D0%B5%D1%85%D0%94%D0%B0%D0%BD%D0%BD%D1%8B%D1%85%7C%0A%7C8%7C%D0%94%D0%B5%D0%B9%D1%81%D1%82%D0%B2%D0%B8%D1%8F%20%D0%B4%D0%BB%D1%8F%20%D1%80%D0%B5%D1%88%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%B8%D0%BD%D1%86%D0%B8%D0%B4%D0%B0%D0%BD%D1%82%D0%B0%3F%20WA%3F%7C%D0%9A%D0%BE%D0%BC%D0%B0%D0%BD%D0%B0%20%D1%81%D0%B5%D1%80%D0%B2%D0%B8%D1%81%D0%B0%20%2F%20SRE%7C%20%D0%A5%D0%A4%2C%20%D0%9F%D0%B5%D1%80%D0%B5%D0%B7%D0%B0%D0%B3%D1%80%D1%83%D0%B7%D0%BA%D0%B0%3F%20%D0%9E%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B4%D1%80%D0%BE%D0%B1%D0%BD%D0%BE%20%7C%0A%7C9%7C%D0%A5%D1%80%D0%BE%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%8F%20%D0%B8%D0%BD%D1%86%D0%B8%D0%B4%D0%B0%D0%BD%D1%82%D0%B0%7C%D0%94%D0%A1%7C10%3A00%20%D0%A2%D1%83%D1%82%20%D0%B1%D1%83%D0%B4%D0%B5%D1%82%20%D0%B2%D0%B0%D1%88%D0%B0%20%D0%B1%D1%83%D0%B4%D0%B5%D1%82%20%D0%B2%D0%B0%D1%88%D0%B0%20%D1%80%D0%B5%D0%BA%D0%BB%D0%B0%D0%BC%D0%B0%0A10%3A30%20%D0%A2%D1%83%D1%82%20%D0%B1%D1%83%D0%B4%D0%B5%D1%82%20%D0%B2%D0%B0%D1%88%D0%B0%20%D0%B1%D1%83%D0%B4%D0%B5%D1%82%20%D0%B2%D0%B0%D1%88%D0%B0%20%D1%80%D0%B5%D0%BA%D0%BB%D0%B0%D0%BC%D0%B0%7C%0A%7C10%7C%D0%A0%D0%B5%D0%BA%D0%BE%D0%BC%D0%B5%D0%BD%D0%B4%D0%B0%D1%86%D0%B8%D0%B8%7C%D0%9A%D0%BE%D0%BE%D1%80%D0%B4%D0%B8%D0%BD%D0%B0%D1%82%D0%BE%D1%80%20%D0%B8%D0%BD%D1%86%D0%B8%D0%B4%D0%B0%D0%BD%D1%82%D0%B0%7C%D0%A0%D0%B5%D0%BA%D0%BE%D0%BC%D0%B5%D0%BD%D0%B4%D0%B0%D1%86%D0%B8%D0%B8%20%D1%84%D0%BE%D1%80%D0%BC%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B8%20%D0%BF%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BD%D0%B8%D0%B9%7C";
        
        // Открываем ссылку в новой вкладке
        window.open(jiraLink, '_blank');
        
        // Показываем уведомление
        showNotification('Открывается Jira для создания Postmortem', 'info');
    }
    
    // Создание карточки в Jira
    async function createJiraCardForPostmortem() {
        const templateId = postmortemTemplateIdInput.value;
        const template = templates.find(t => t.id === templateId);
        
        if (!template) {
            showNotification('Шаблон инцидента не найден', 'error');
            return;
        }
        
        // Проверяем обязательные поля
        if (!postmortemCoordinatorSelect || !postmortemAffectedGroupSelect || 
            !postmortemTicketsCountInput || !postmortemServiceNameInput || 
            !postmortemRootCauseInput || !postmortemSolutionInput) {
            showNotification('Не все поля формы Postmortem найдены', 'error');
            return;
        }
        
        if (!postmortemCoordinatorSelect.value || !postmortemAffectedGroupSelect.value || 
            !postmortemTicketsCountInput.value || !postmortemServiceNameInput.value || 
            !postmortemRootCauseInput.value || !postmortemSolutionInput.value) {
            showNotification('Пожалуйста, заполните все обязательные поля Postmortem', 'error');
            return;
        }
        
        // Получаем значения из формы
        let coordinator = postmortemCoordinatorSelect.value;
        let affectedGroup = postmortemAffectedGroupSelect.value;
        const ticketsCount = postmortemTicketsCountInput.value;
        const serviceName = postmortemServiceNameInput.value;
        const rootCause = postmortemRootCauseInput.value;
        console.log("rootCause" + rootCause)
        const solution = postmortemSolutionInput.value;
        console.log("solution" + solution)
        // Если выбрано ручное заполнение для координатора, берем значение из кастомного поля
        if (coordinator === 'Ручное заполнение' && postmortemCoordinatorCustom) {
            coordinator = postmortemCoordinatorCustom.value.trim() || coordinator;
        }
        
        // Если выбрано ручное заполнение для группы пользователей, берем значение из кастомного поля
        if (affectedGroup === 'Ручное заполнение' && postmortemAffectedGroupCustom) {
            affectedGroup = postmortemAffectedGroupCustom.value.trim() || affectedGroup;
        }
        
        // Получаем хронологию
        const timeline = formatTimeline(template);
        
        // Формируем строку таблицы для Confluence
        const tableRow = generateTableRowForConfluence(template, ticketsCount, serviceName, solution, rootCause);
        console.log("createJiraCardForPostmortem " + tableRow)
        
        // Формируем Postmortem сообщение с заголовком "ЧекЛист протокола:"
        const postmortemMessage = `ЧекЛист протокола: 
|1|Номер инцидента|ДС|${template.incidentNumber}|
|2|Координатор инцидента|Координатор инцидента|${coordinator}|
|3|На какую группу сотрудников повлиял инцидент?|Администратор|${affectedGroup}|
|4|Какое количество обращений?|2L|${ticketsCount}|
|5|Как выражалась проблема?|Администратор|${template.problemName}|
|6|Техническое название сервиса?|Команда сервиса|${serviceName}|
|7|Причина возникновения инцидента?|Команда сервиса|${rootCause}|
|8|Действия для решения инцидента? WA?|Команда сервиса / SRE|${solution}|
|9|Хронология инцидента|ДС|${timeline}|
|10|Рекомендации|Координатор инцидента|Рекомендации формирования поручений|`;
        
        // Формируем полное сообщение
        const description = `${tableRow}\n\n${postmortemMessage}`;
        
        // Показываем диалог для ввода учетных данных
        showJiraCredentialsDialog(template, description);
    }
    
    // Показать диалог ввода учетных данных Jira
    function showJiraCredentialsDialog(template, description) {
        // Создаем модальное окно
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        `;
        
        modal.innerHTML = `
            <div class="modal-content" style="
                background: #232323;
                padding: 20px;
                border-radius: 8px;
                width: 500px;
                overflow-y: auto;
            ">
                <div class="modal-header" style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                ">
                    <h3 style="margin: 0;">Создание карточки в Jira</h3>
                    <button class="close-modal" style="
                        background: none;
                        border: none;
                        font-size: 20px;
                        cursor: pointer;
                        color: #666;
                    ">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label for="jiraToken">Токен Jira:</label>
                        <input type="password" id="jiraToken" class="form-control" 
                            placeholder="Введите токен" 
                            style="width: 100%; padding: 8px; margin-top: 5px;">
                    </div>
                </div>
                <div class="modal-footer" style="
                    margin-top: 20px;
                    display: flex;
                    justify-content: flex-end;
                    gap: 10px;
                ">
                    <button class="btn btn-secondary cancel-jira" style="
                        padding: 8px 16px;
                        background: #6c757d;
                        color: white;
                        border: none;
                        border-radius: 4px;
                        cursor: pointer;
                    ">Отмена</button>
                    <button class="btn btn-primary create-jira" style="
                        padding: 8px 16px;
                        background: #0052cc;
                        color: white;
                        border: none;
                        border-radius: 4px;
                        cursor: pointer;
                    ">Создать задачу</button>
                </div>
                <div id="jiraResult" style="margin-top: 15px;"></div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Обработчики для модального окна
        modal.querySelector('.close-modal').addEventListener('click', function() {
            document.body.removeChild(modal);
        });
        
        modal.querySelector('.cancel-jira').addEventListener('click', function() {
            document.body.removeChild(modal);
        });
        
        modal.querySelector('.create-jira').addEventListener('click', async function() {
            const jiraToken = document.getElementById('jiraToken').value;
            // Получаем ID текущего шаблона из скрытого поля формы
            const templateId = postmortemTemplateIdInput.value;
            if (!templateId) {
                alert('Не найден ID инцидента');
                return;
            }
            
            // Ищем шаблон по ID
            const template = templates.find(t => t.id === templateId);
            if (!template) {
                alert('Шаблон инцидента не найден');
                return;
            }
            
            // Создаем summary на основе данных инцидента
            const summary = template.incidentNumber;

            const projectKey = "HRPITSM";
            const issueType = "Epic"
            
            if (!jiraToken) {
                alert('Пожалуйста, заполните все поля');
                return;
            }
            
            // Показываем индикатор загрузки
            const createBtn = modal.querySelector('.create-jira');
            const originalText = createBtn.textContent;
            createBtn.textContent = 'Создание...';
            createBtn.disabled = true;
            
            // Создаем данные для отправки
            const issueData = {
                templateId: template.id,
                jiraToken: jiraToken,
                summary: summary,
                projectKey: projectKey,
                issueType: issueType,
                description: description,
                incidentNumber: template.incidentNumber
            };
            
            try {
                const result = await createJiraIssue(issueData);
                
                const resultDiv = document.getElementById('jiraResult');
                
                if (result.success) {
                    resultDiv.innerHTML = `
                        <div style="background: #d4edda; color: #155724; padding: 10px; border-radius: 4px; margin-top: 10px;">
                            ✅ Задача успешно создана!
                            <br>Ключ задачи: ${result.issueKey}
                            <br>ID: ${result.issueId}
                            <br>Ссылка: <a href="${result.link}" target="_blank">${result.link}</a>
                        </div>
                    `;
                    showNotification('Карточка в Jira успешно создана', 'success');
                } else {
                    resultDiv.innerHTML = `
                        <div style="background: #f8d7da; color: #721c24; padding: 10px; border-radius: 4px; margin-top: 10px;">
                            ❌ Ошибка: ${result.error || 'Неизвестная ошибка'}
                        </div>
                    `;
                }
            } catch (error) {
                const resultDiv = document.getElementById('jiraResult');
                resultDiv.innerHTML = `
                    <div style="background: #f8d7da; color: #721c24; padding: 10px; border-radius: 4px; margin-top: 10px;">
                        ❌ Ошибка: ${error.message}
                    </div>
                `;
                showNotification('Ошибка создания карточки в Jira', 'error');
            } finally {
                // Восстанавливаем кнопку
                createBtn.textContent = originalText;
                createBtn.disabled = false;
            }
        });
    }
    
    function showStatusFormForTemplate(id) {
        const template = templates.find(t => t.id === id);
        if (template) {
            statusTemplateIdInput.value = template.id;
            statusProblemNameInput.value = template.problemName;
            
            // Убираем readonly с поля влияния
            if (statusImpactInput) {
                statusImpactInput.readOnly = false;
                
                // Берем влияние из последнего статуса, если он есть, иначе из основного шаблона
                let currentImpact = template.impact;
                if (template.statusUpdates && template.statusUpdates.length > 0) {
                    // Берем последний статус (первый в массиве, так как они добавляются через unshift)
                    const lastStatus = template.statusUpdates[0];
                    currentImpact = lastStatus.impact;
                }
                
                statusImpactInput.value = currentImpact;
            }
            
            // Проверяем и корректируем прогнозное время
            const adjustedTime = checkAndAdjustEstimatedTime(template.estimatedResolution);
            if (statusEstimatedResolutionInput) {
                statusEstimatedResolutionInput.value = adjustedTime;
            }
            
            if (statusDetailsInput) {
                statusDetailsInput.value = '';
            }
            
            editingStatusId = null;
            if (submitStatusBtn) {
                submitStatusBtn.textContent = 'Проверить и отправить';
            }
            
            showStatusForm();
        }
    }
    
    function showCompleteFormForTemplate(id) {
        const template = templates.find(t => t.id === id);
        if (template) {
            completeTemplateIdInput.value = template.id;
            if (completeProblemNameInput) {
                completeProblemNameInput.value = template.problemName;
            }
            
            // Берем влияние из последнего статуса, если он есть, иначе из основного шаблона
            let currentImpact = template.impact;
            if (template.statusUpdates && template.statusUpdates.length > 0) {
                // Берем последний статус (первый в массиве, так как они добавляются через unshift)
                const lastStatus = template.statusUpdates[0];
                currentImpact = lastStatus.impact;
            }
            
            if (completeImpactInput) {
                completeImpactInput.value = currentImpact;
            }
            
            if (completeDetailsInput) {
                completeDetailsInput.value = '';
            }
            
            showCompleteForm();
        }
    }
    
    function showStatusFormForEdit(templateId, statusId) {
        const template = templates.find(t => t.id === templateId);
        if (template) {
            const statusUpdate = template.statusUpdates.find(s => s.id === statusId);
            if (statusUpdate) {
                statusTemplateIdInput.value = template.id;
                
                if (statusProblemNameInput) {
                    statusProblemNameInput.value = statusUpdate.problemName;
                }
                
                if (statusImpactInput) {
                    statusImpactInput.readOnly = false;
                    statusImpactInput.value = statusUpdate.impact;
                }
                
                // Форматируем время для input[type="datetime-local"]
                const estimatedDate = parseDate(statusUpdate.estimatedResolution);
                const estimatedDateTime = formatDateForInput(estimatedDate);
                
                if (statusEstimatedResolutionInput) {
                    statusEstimatedResolutionInput.value = estimatedDateTime;
                }
                
                if (statusDetailsInput) {
                    statusDetailsInput.value = statusUpdate.details;
                }
                
                editingStatusId = statusId;
                
                // Меняем текст кнопки на "Обновить статус"
                if (submitStatusBtn) {
                    submitStatusBtn.textContent = 'Проверить и обновить';
                }
                
                showStatusForm();
            }
        }
    }
    
    function checkAndAdjustEstimatedTime(estimatedTime) {
        const now = new Date();
        const estimatedDate = parseDate(estimatedTime);
        
        if (!estimatedDate || isNaN(estimatedDate.getTime())) {
            return estimatedTime;
        }
        
        // Разница в миллисекундах
        const timeDiff = estimatedDate.getTime() - now.getTime();
        // Разница в минутах
        const minutesDiff = timeDiff / (1000 * 60);
        
        // Если осталось меньше 30 минут, продлеваем на 1 час
        if (minutesDiff < 30) {
            estimatedDate.setHours(estimatedDate.getHours() + 1);
            showNotification('Прогнозное время автоматически продлено на 1 час', 'info');
        }
        
        // Форматируем обратно в формат для input[type="datetime-local"]
        return formatDateForInput(estimatedDate);
    }
    
    function showStatusPreview() {
        const template = templates.find(t => t.id === statusTemplateIdInput.value);
        const impact = statusImpactInput ? statusImpactInput.value : '';
        const estimatedResolution = statusEstimatedResolutionInput ? statusEstimatedResolutionInput.value : '';
        const details = statusDetailsInput ? statusDetailsInput.value : '';
        
        const formattedMessage = `Статус инцидента: ${template ? template.incidentNumber : ''}
Влияние: ${impact}
Прогнозное время решения: ${formatDateDDMMYYYY(estimatedResolution)}
Детали: ${details}`;
        
        if (statusPreviewMessage) {
            statusPreviewMessage.textContent = formattedMessage;
        }
        
        // Меняем текст кнопки подтверждения в зависимости от того, редактируем или создаем
        if (confirmStatusSendBtn) {
            if (editingStatusId) {
                confirmStatusSendBtn.textContent = 'Обновить статус';
            } else {
                confirmStatusSendBtn.textContent = 'Отправить статус';
            }
        }
        
        hideStatusForm();
        showStatusPreviewContainer();
    }
    
    function showCompletePreview() {
        const templateId = completeTemplateIdInput.value;
        const template = templates.find(t => t.id === templateId);
        const impact = completeImpactInput ? completeImpactInput.value : '';
        const details = completeDetailsInput ? completeDetailsInput.value : '';
        
        // Используем номер инцидента из шаблона
        const incidentNumber = template ? template.incidentNumber : '';
        
        const formattedMessage = `Статус инцидента: ${incidentNumber}
Влияние: ${impact}
Детали: ${details}`;

        if (completePreviewMessage) {
            completePreviewMessage.textContent = formattedMessage;
        }
        
        hideCompleteForm();
        showCompletePreviewContainer();
    }
    
    function showIncidentDetails(id) {
        const template = templates.find(t => t.id === id);
        if (template) {
            currentIncidentId = id;
            
            // Показываем основное сообщение с форматом ЧЧ:ММ ДД.MM.YYYY
            const mainMessage = `Коллеги, на текущий момент наблюдается проблема: ${template.problemName}
Влияние: ${template.impact}
Заведен инцидент, идет разбор проблемы
Время начала инцидента: ${formatDateDDMMYYYY(template.startTime)}
Прогнозное время решения инцидента: ${formatDateDDMMYYYY(template.estimatedResolution)}
Доп. информация: ${template.incidentNumber}
Ссылка для подключения в Jazz: ${template.jazzLink}`;
            
            // Используем существующий элемент incidentMainMessage вместо перезаписи всего блока
            const incidentMainSection = document.querySelector('#incidentDetailsContainer .incident-main');
            
            if (incidentMainSection) {
                // Создаем заголовок с кнопкой копирования
                incidentMainSection.innerHTML = `
                    <div class="section-header">
                        <h3>Основное сообщение</h3>
                        <button class="btn btn-small btn-info copy-main-btn" title="Копировать сообщение">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                            </svg>
                        </button>
                    </div>
                    <div id="incidentMainMessage" class="preview-message">${mainMessage}</div>
                `;
                
                // Добавляем обработчик для кнопки копирования основного сообщения
                const copyMainBtn = incidentMainSection.querySelector('.copy-main-btn');
                if (copyMainBtn) {
                    copyMainBtn.addEventListener('click', function() {
                        copyTextToClipboard(mainMessage);
                    });
                }
            }
            
            // Показываем историю статусов
            if (statusUpdatesList) {
                updateStatusUpdatesList(template.statusUpdates || []);
            }
            
            // Управляем видимостью кнопок в зависимости от статуса инцидента
            updateDetailsActionsVisibility(template.status);
            
            // Показываем контейнер деталей
            showIncidentDetailsContainer();
        }
    }
    
    function updateDetailsActionsVisibility(status) {
        if (!sendStatusFromDetailsBtn || !completeFromDetailsBtn || !editTemplateFromDetailsBtn || !createPostmortemBtn) {
            return;
        }
        
        // Скрываем или показываем кнопки в зависимости от статуса инцидента
        if (status === 'completed') {
            sendStatusFromDetailsBtn.style.display = 'none';
            completeFromDetailsBtn.style.display = 'none';
            editTemplateFromDetailsBtn.style.display = 'flex';
            createPostmortemBtn.style.display = 'flex'; // Показываем кнопку Postmortem только для завершенных инцидентов
        } else {
            sendStatusFromDetailsBtn.style.display = 'flex';
            completeFromDetailsBtn.style.display = 'flex';
            editTemplateFromDetailsBtn.style.display = 'flex';
            createPostmortemBtn.style.display = 'none'; // Скрываем кнопку Postmortem для активных инцидентов
        }
    }
    
    function updateStatusUpdatesList(statusUpdates) {
        if (!statusUpdatesList) return;
        
        if (statusUpdates.length === 0) {
            statusUpdatesList.innerHTML = '<div class="empty-state">Нет отправленных статусов</div>';
            return;
        }
        
        // Сортируем статусы по времени (новые сверху)
        const sortedUpdates = [...statusUpdates].sort((a, b) => {
            const timeA = parseDate(a.timestamp)?.getTime() || 0;
            const timeB = parseDate(b.timestamp)?.getTime() || 0;
            return timeB - timeA; // Новые сверху
        });
        
        statusUpdatesList.innerHTML = '';
        sortedUpdates.forEach(update => {
            const statusItem = document.createElement('div');
            statusItem.className = 'status-item';
            
            const template = templates.find(t => t.id === update.templateId);
            let statusContent;
            if (update.type === 'completion') {
                statusContent = `Статус инцидента: ${template ? template.incidentNumber : ''}
Влияние: ${update.impact}
Детали: ${update.details}`;
            } else {
                statusContent = `Статус инцидента: ${template ? template.incidentNumber : ''}
Влияние: ${update.impact}
Прогнозное время решения: ${formatDateDDMMYYYY(update.estimatedResolution)}
Детали: ${update.details}`;
            }
            
            // Экранируем текст для атрибута data-content
            const escapedContent = escapeHtml(statusContent);
            
            // Добавляем время и кнопки
            let timeDisplay = update.displayTimestamp || update.timestamp;
            if (update.updatedAt) {
                timeDisplay += ` (обновлен: ${update.updatedAt})`;
            }
            
            let editButton = '';
            let copyButton = `<button class="btn btn-small btn-info copy-status-btn" data-content="${escapedContent}" title="Копировать статус">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                </svg>
            </button>`;
            
            if (update.type !== 'completion') {
                editButton = `<button class="btn btn-small btn-info edit-status-btn" data-template-id="${update.templateId}" data-status-id="${update.id}" title="Редактировать статус">✎</button>`;
            }
            
            statusItem.innerHTML = `
                <div class="status-header">
                    <div class="status-time">${timeDisplay}</div>
                    <div class="status-actions">
                        ${copyButton}
                        ${editButton}
                    </div>
                </div>
                <div class="status-content">${statusContent}</div>
            `;
            
            statusUpdatesList.appendChild(statusItem);
        });
        
        // Добавляем обработчики для кнопок копирования статусов
        document.querySelectorAll('.copy-status-btn').forEach(button => {
            button.addEventListener('click', function() {
                const content = this.getAttribute('data-content');
                copyTextToClipboard(content);
            });
        });
        
        // Добавляем обработчики для кнопок редактирования статусов
        document.querySelectorAll('.edit-status-btn').forEach(button => {
            button.addEventListener('click', function() {
                const templateId = this.getAttribute('data-template-id');
                const statusId = this.getAttribute('data-status-id');
                showStatusFormForEdit(templateId, statusId);
            });
        });
    }
    
    function copyStatusMessageToClipboard() {
        if (!statusPreviewMessage) return;
        
        const messageText = statusPreviewMessage.textContent;
        
        navigator.clipboard.writeText(messageText).then(function() {
            showNotification('Текст статуса скопирован в буфер обмена', 'success');
        }).catch(function(err) {
            // Fallback для старых браузеров
            const textArea = document.createElement('textarea');
            textArea.value = messageText;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                showNotification('Текст статуса скопирован в буфер обмена', 'success');
            } catch (err) {
                showNotification('Не удалось скопировать текст статуса', 'error');
            }
            document.body.removeChild(textArea);
        });
    }
    
    function copyCompleteMessageToClipboard() {
        if (!completePreviewMessage) return;
        
        const messageText = completePreviewMessage.textContent;
        
        navigator.clipboard.writeText(messageText).then(function() {
            showNotification('Текст завершения скопирован в буфер обмена', 'success');
        }).catch(function(err) {
            // Fallback для старых браузеров
            const textArea = document.createElement('textarea');
            textArea.value = messageText;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                showNotification('Текст завершения скопирован в буфер обмена', 'success');
            } catch (err) {
                showNotification('Не удалось скопировать текст завершения', 'error');
            }
            document.body.removeChild(textArea);
        });
    }
    
    async function deleteLinkTemplate(id) {
        if (!id) return;
        
        if (confirm('Вы уверены, что хотите удалить этот шаблон ссылки?')) {
            try {
                const response = await fetch(`/api/links/${id}`, {
                    method: 'DELETE'
                });
                
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
                }
                
                const result = await response.json();
                
                if (result.success) {
                    await loadLinkTemplates();
                    updateLinkTemplatesSelect();
                    updateSavedLinksList();
                    showNotification('Шаблон ссылки успешно удален', 'info');
                } else {
                    showNotification('Ошибка при удалении шаблона ссылки', 'error');
                }
            } catch (error) {
                console.error('Ошибка удаления шаблона ссылки:', error);
                showNotification(`Ошибка при удалении шаблона ссылки: ${error.message}`, 'error');
            }
        }
    }
    
    // Обновить селект шаблонов ссылок - ИСПРАВЛЕНО
    function updateLinkTemplatesSelect() {
        if (!linkTemplatesSelect) return;
        
        // Сохраняем текущее выбранное значение
        const currentValue = linkTemplatesSelect.value;
        
        linkTemplatesSelect.innerHTML = '<option value="">Выберите шаблон...</option>';
        
        linkTemplates.forEach(link => {
            const option = document.createElement('option');
            option.value = link.url; // Используем URL как значение
            option.textContent = link.name;
            option.setAttribute('data-id', link.id); // Сохраняем ID в data-атрибуте
            linkTemplatesSelect.appendChild(option);
        });
        
        // Восстанавливаем выбранное значение, если оно было
        if (currentValue) {
            const optionExists = Array.from(linkTemplatesSelect.options).some(option => option.value === currentValue);
            if (optionExists) {
                linkTemplatesSelect.value = currentValue;
            }
        }
    }
    
    function updateSavedLinksList() {
        if (!savedLinksList) return;
        
        if (linkTemplates.length === 0) {
            savedLinksList.innerHTML = '<div class="empty-state">Нет сохраненных шаблонов ссылок</div>';
            return;
        }
        
        savedLinksList.innerHTML = '';
        linkTemplates.forEach(link => {
            const linkItem = document.createElement('div');
            linkItem.className = 'link-template-item';
            
            linkItem.innerHTML = `
                <div class="link-template-info">
                    <div class="link-template-name">${escapeHtml(link.name)}</div>
                    <div class="link-template-url">${escapeHtml(link.url)}</div>
                </div>
                <button class="btn btn-small btn-danger delete-link-btn" data-id="${link.id}">Удалить</button>
            `;
            
            savedLinksList.appendChild(linkItem);
        });
        
        // Добавляем обработчики для кнопок удаления
        document.querySelectorAll('.delete-link-btn').forEach(button => {
            button.addEventListener('click', function() {
                const linkId = this.getAttribute('data-id');
                deleteLinkTemplate(linkId);
            });
        });
    }
    
    // Вспомогательные функции
    function setCurrentDateTime() {
        const now = new Date();
        
        // Форматируем дату и время для input[type="datetime-local"]
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        
        const localDateTime = `${year}-${month}-${day}T${hours}:${minutes}`;
        const startTimeInput = document.getElementById('startTime');
        if (startTimeInput) {
            startTimeInput.value = localDateTime;
        }
        
        // Установить время решения на 1 час позже
        setEstimatedTime(1);
    }
    
    function setEstimatedTime(hours) {
        const startTimeInput = document.getElementById('startTime');
        if (!startTimeInput || !startTimeInput.value) return;
        
        // Создаем Date объект из значения поля начала инцидента
        const startDate = parseDate(startTimeInput.value);
        
        // Добавляем указанное количество часов
        startDate.setHours(startDate.getHours() + hours);
        
        // Форматируем обратно в формат для input[type="datetime-local"]
        const estimatedDateTime = formatDateForInput(startDate);
        const estimatedResolutionInput = document.getElementById('estimatedResolution');
        if (estimatedResolutionInput) {
            estimatedResolutionInput.value = estimatedDateTime;
        }
    }
    
    function addHoursToTime(timeInput, hours) {
        const timeValue = timeInput.value;
        
        // Если поле пустое, используем текущее время
        let baseDate;
        if (!timeValue) {
            baseDate = new Date();
        } else {
            baseDate = parseDate(timeValue);
        }
        
        // Добавляем указанное количество часов
        baseDate.setHours(baseDate.getHours() + hours);
        
        // Форматируем обратно в формат для input[type="datetime-local"]
        const newDateTime = formatDateForInput(baseDate);
        timeInput.value = newDateTime;
    }
    
    function formatDateForInput(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    }
    
    function showPreview() {
        const problemName = document.getElementById('problemName');
        const impact = document.getElementById('impact');
        const startTime = document.getElementById('startTime');
        const estimatedResolution = document.getElementById('estimatedResolution');
        const incidentNumber = document.getElementById('incidentNumber');
        const jazzLink = document.getElementById('jazzLink');
        
        if (!problemName || !impact || !startTime || !estimatedResolution || !incidentNumber || !jazzLink) {
            showNotification('Не все поля формы найдены', 'error');
            return;
        }
        
        const formattedMessage = `Коллеги, на текущий момент наблюдается проблема: ${problemName.value}
Влияние: ${impact.value}
Заведен инцидент, идет разбор проблемы
Время начала инцидента: ${formatDateDDMMYYYY(startTime.value)}
Прогнозное время решения инцидента: ${formatDateDDMMYYYY(estimatedResolution.value)}
Доп. информация: ${incidentNumber.value}
Ссылка для подключения в Jazz: ${jazzLink.value}`;
        
        if (previewMessage) {
            previewMessage.textContent = formattedMessage;
        }
        
        hideTemplateForm();
        showPreviewContainer();
    }
    
    function copyMessageToClipboard() {
        if (!previewMessage) return;
        
        const messageText = previewMessage.textContent;
        
        navigator.clipboard.writeText(messageText).then(function() {
            showNotification('Текст скопирован в буфер обмена', 'success');
        }).catch(function(err) {
            // Fallback для старых браузеров
            const textArea = document.createElement('textarea');
            textArea.value = messageText;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                showNotification('Текст скопирован в буфер обмена', 'success');
            } catch (err) {
                showNotification('Не удалось скопировать текст', 'error');
            }
            document.body.removeChild(textArea);
        });
    }
    
    function editTemplate(id) {
        const template = templates.find(t => t.id === id);
        if (template) {
            showTemplateForm();
            isEditing = true;
            if (formTitle) {
                formTitle.textContent = 'Редактирование шаблона инцидента';
            }
            if (submitBtn) {
                submitBtn.textContent = 'Проверить и отправить';
            }
            
            const problemNameInput = document.getElementById('problemName');
            const impactInput = document.getElementById('impact');
            const startTimeInput = document.getElementById('startTime');
            const estimatedResolutionInput = document.getElementById('estimatedResolution');
            const incidentNumberInput = document.getElementById('incidentNumber');
            const jazzLinkInput = document.getElementById('jazzLink');
            
            if (problemNameInput) problemNameInput.value = template.problemName;
            if (impactInput) impactInput.value = template.impact;
            if (startTimeInput) startTimeInput.value = template.startTime;
            if (estimatedResolutionInput) estimatedResolutionInput.value = template.estimatedResolution;
            if (incidentNumberInput) incidentNumberInput.value = template.incidentNumber;
            if (jazzLinkInput) jazzLinkInput.value = template.jazzLink;
            if (templateIdInput) templateIdInput.value = template.id;
        }
    }
    
    async function deleteTemplate(id) {
        if (confirm('Вы уверены, что хотите удалить этот шаблон?')) {
            try {
                const response = await fetch(`/api/templates/${id}`, {
                    method: 'DELETE'
                });
                
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
                }
                
                const result = await response.json();
                
                if (result.success) {
                    await loadTemplates();
                    showNotification('Шаблон инцидента успешно удален', 'info');
                } else {
                    showNotification('Ошибка при удалении шаблона', 'error');
                }
            } catch (error) {
                console.error('Ошибка удаления шаблона:', error);
                showNotification(`Ошибка при удалении шаблона: ${error.message}`, 'error');
            }
        }
    }
    
    function updateTemplatesList() {
        if (!templatesList) return;
        
        if (templates.length === 0) {
            templatesList.innerHTML = '<div class="empty-state">Нет отправленных сообщений</div>';
            return;
        }
        
        templatesList.innerHTML = '';
        templates.forEach(template => {
            const templateItem = document.createElement('div');
            templateItem.className = `template-item ${template.status === 'completed' ? 'completed' : ''}`;
            
            const formattedMessage = `Коллеги, на текущий момент наблюдается проблема: ${template.problemName}
Влияние: ${template.impact}
Заведен инцидент, идет разбор проблемы
Время начала инцидента: ${formatDateDDMMYYYY(template.startTime)}
Прогнозное время решения инцидента: ${formatDateDDMMYYYY(template.estimatedResolution)}
Доп. информация: ${template.incidentNumber}
Ссылка для подключения в Jazz: ${template.jazzLink}`;
            
            const displayTime = template.displayTimestamp || template.timestamp;
            const updatedTime = template.updatedAt ? ` (обновлен: ${template.updatedAt})` : '';
            
            templateItem.innerHTML = `
                <div class="template-content-wrapper">
                    <div class="template-header">
                        <div class="template-title">${template.problemName} ${template.status === 'completed' ? '(Завершен)' : ''}</div>
                        <div class="template-time">${displayTime}${updatedTime}</div>
                    </div>
                    <div class="template-content">${formattedMessage}</div>
                </div>
                <button class="expand-btn" onclick="window.showIncidentDetails('${template.id}')" title="Показать детали">+</button>
            `;
            
            templatesList.appendChild(templateItem);
        });
    }
    
    // Форматирование времени в формате ЧЧ:ММ ДД.MM.YYYY
    function formatDateDDMMYYYY(dateTimeString) {
        if (!dateTimeString) return '??:?? ??.??.????';
        
        const date = parseDate(dateTimeString);
        if (!date || isNaN(date.getTime())) {
            return '??:?? ??.??.????';
        }
        
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        
        return `${hours}:${minutes} ${day}.${month}.${year}`;
    }
    
    // Парсинг даты из различных форматов
    function parseDate(dateString) {
        if (!dateString) return null;
        
        try {
            // Прямой парсинг
            const date = new Date(dateString);
            if (!isNaN(date.getTime())) {
                return date;
            }
            
            // Пытаемся распарсить формат "DD.MM.YYYY, HH:MM:SS"
            const ruFormatMatch = dateString.match(/(\d{2})\.(\d{2})\.(\d{4}),\s*(\d{2}):(\d{2}):(\d{2})/);
            if (ruFormatMatch) {
                const [, day, month, year, hours, minutes, seconds] = ruFormatMatch;
                return new Date(year, month - 1, day, hours, minutes, seconds);
            }
            
            // Пытаемся распарсить формат "YYYY-MM-DDTHH:MM"
            const isoMatch = dateString.match(/(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
            if (isoMatch) {
                const [, year, month, day, hours, minutes] = isoMatch;
                return new Date(year, month - 1, day, hours, minutes);
            }
            
            return null;
        } catch (e) {
            return null;
        }
    }
    
    function showNotification(message, type) {
        if (!notification) return;
        
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
    
    // Функции показа/скрытия контейнеров
    function showTemplateForm() {
        if (templateFormContainer) templateFormContainer.classList.remove('hidden');
        if (previewContainer) previewContainer.classList.add('hidden');
        if (statusFormContainer) statusFormContainer.classList.add('hidden');
        if (statusPreviewContainer) statusPreviewContainer.classList.add('hidden');
        if (completeFormContainer) completeFormContainer.classList.add('hidden');
        if (completePreviewContainer) completePreviewContainer.classList.add('hidden');
        if (incidentDetailsContainer) incidentDetailsContainer.classList.add('hidden');
        if (linksManagementContainer) linksManagementContainer.classList.add('hidden');
        if (postmortemFormContainer) postmortemFormContainer.classList.add('hidden');
        if (createIncidentModal) createIncidentModal.style.display = 'none';
    }
    
    function hideTemplateForm() {
        if (templateFormContainer) templateFormContainer.classList.add('hidden');
    }
    
    function showPreviewContainer() {
        if (previewContainer) previewContainer.classList.remove('hidden');
        if (createIncidentModal) createIncidentModal.style.display = 'none';
    }
    
    function hidePreview() {
        if (previewContainer) previewContainer.classList.add('hidden');
    }
    
    function showStatusForm() {
        if (statusFormContainer) statusFormContainer.classList.remove('hidden');
        if (templateFormContainer) templateFormContainer.classList.add('hidden');
        if (previewContainer) previewContainer.classList.add('hidden');
        if (statusPreviewContainer) statusPreviewContainer.classList.add('hidden');
        if (completeFormContainer) completeFormContainer.classList.add('hidden');
        if (completePreviewContainer) completePreviewContainer.classList.add('hidden');
        if (incidentDetailsContainer) incidentDetailsContainer.classList.add('hidden');
        if (linksManagementContainer) linksManagementContainer.classList.add('hidden');
        if (postmortemFormContainer) postmortemFormContainer.classList.add('hidden');
        if (createIncidentModal) createIncidentModal.style.display = 'none';
    }
    
    function hideStatusForm() {
        if (statusFormContainer) statusFormContainer.classList.add('hidden');
    }
    
    function showStatusPreviewContainer() {
        if (statusPreviewContainer) statusPreviewContainer.classList.remove('hidden');
    }
    
    function hideStatusPreview() {
        if (statusPreviewContainer) statusPreviewContainer.classList.add('hidden');
    }
    
    function showCompleteForm() {
        if (completeFormContainer) completeFormContainer.classList.remove('hidden');
        if (templateFormContainer) templateFormContainer.classList.add('hidden');
        if (previewContainer) previewContainer.classList.add('hidden');
        if (statusFormContainer) statusFormContainer.classList.add('hidden');
        if (statusPreviewContainer) statusPreviewContainer.classList.add('hidden');
        if (completePreviewContainer) completePreviewContainer.classList.add('hidden');
        if (incidentDetailsContainer) incidentDetailsContainer.classList.add('hidden');
        if (linksManagementContainer) linksManagementContainer.classList.add('hidden');
        if (postmortemFormContainer) postmortemFormContainer.classList.add('hidden');
        if (createIncidentModal) createIncidentModal.style.display = 'none';
    }
    
    function hideCompleteForm() {
        if (completeFormContainer) completeFormContainer.classList.add('hidden');
    }
    
    function showCompletePreviewContainer() {
        if (completePreviewContainer) completePreviewContainer.classList.remove('hidden');
    }
    
    function hideCompletePreview() {
        if (completePreviewContainer) completePreviewContainer.classList.add('hidden');
    }
    
    function showIncidentDetailsContainer() {
        if (incidentDetailsContainer) incidentDetailsContainer.classList.remove('hidden');
        if (templateFormContainer) templateFormContainer.classList.add('hidden');
        if (previewContainer) previewContainer.classList.add('hidden');
        if (statusFormContainer) statusFormContainer.classList.add('hidden');
        if (statusPreviewContainer) statusPreviewContainer.classList.add('hidden');
        if (completeFormContainer) completeFormContainer.classList.add('hidden');
        if (completePreviewContainer) completePreviewContainer.classList.add('hidden');
        if (linksManagementContainer) linksManagementContainer.classList.add('hidden');
        if (postmortemFormContainer) postmortemFormContainer.classList.add('hidden');
        if (createIncidentModal) createIncidentModal.style.display = 'none';
    }
    
    function hideIncidentDetails() {
        if (incidentDetailsContainer) incidentDetailsContainer.classList.add('hidden');
    }
    
    function showLinksManagement() {
        if (linksManagementContainer) linksManagementContainer.classList.remove('hidden');
        if (templateFormContainer) templateFormContainer.classList.add('hidden');
        if (previewContainer) previewContainer.classList.add('hidden');
        if (statusFormContainer) statusFormContainer.classList.add('hidden');
        if (statusPreviewContainer) statusPreviewContainer.classList.add('hidden');
        if (completeFormContainer) completeFormContainer.classList.add('hidden');
        if (completePreviewContainer) completePreviewContainer.classList.add('hidden');
        if (incidentDetailsContainer) incidentDetailsContainer.classList.add('hidden');
        if (postmortemFormContainer) postmortemFormContainer.classList.add('hidden');
        if (createIncidentModal) createIncidentModal.style.display = 'none';
    }
    
    function hideLinksManagement() {
        if (linksManagementContainer) linksManagementContainer.classList.add('hidden');
    }
    
    function showPostmortemForm() {
        if (postmortemFormContainer) postmortemFormContainer.classList.remove('hidden');
        if (templateFormContainer) templateFormContainer.classList.add('hidden');
        if (previewContainer) previewContainer.classList.add('hidden');
        if (statusFormContainer) statusFormContainer.classList.add('hidden');
        if (statusPreviewContainer) statusPreviewContainer.classList.add('hidden');
        if (completeFormContainer) completeFormContainer.classList.add('hidden');
        if (completePreviewContainer) completePreviewContainer.classList.add('hidden');
        if (incidentDetailsContainer) incidentDetailsContainer.classList.add('hidden');
        if (linksManagementContainer) linksManagementContainer.classList.add('hidden');
        if (createIncidentModal) createIncidentModal.style.display = 'none';
    }
    
    function hidePostmortemForm() {
        if (postmortemFormContainer) postmortemFormContainer.classList.add('hidden');
    }
    
    function resetForm() {
        if (incidentForm) {
            incidentForm.reset();
        }
        if (templateIdInput) {
            templateIdInput.value = '';
        }
        // Сбрасываем чекбокс создания инцидента
        shouldCreateIncident = false;
        if (incidentCheckboxToggle) {
            incidentCheckboxToggle.classList.remove('checked');
            incidentCheckboxToggle.title = "Создать инцидент";
        }
        // Сбрасываем поле incidentNumber
        const incidentNumberInput = document.getElementById('incidentNumber');
        if (incidentNumberInput) {
            incidentNumberInput.required = true;
            incidentNumberInput.setAttribute('required', 'required');
            incidentNumberInput.placeholder = "Номер инцидента *";
        }
    }
    
    // Сделаем функции глобальными для использования в обработчиках onclick
    window.editTemplate = editTemplate;
    window.deleteTemplate = deleteTemplate;
    window.deleteLinkTemplate = deleteLinkTemplate;
    window.showStatusFormForTemplate = showStatusFormForTemplate;
    window.showCompleteFormForTemplate = showCompleteFormForTemplate;
    window.showIncidentDetails = showIncidentDetails;
});
