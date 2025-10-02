// imc.js - VERSIÓN FINAL CORREGIDA
console.log('🚀 IMC.JS CARGADO - VERSIÓN FINAL');

// Desactivar completamente el formulario original y crear uno nuevo
function replaceFormBehavior() {
    console.log('🔧 Reemplazando comportamiento del formulario...');
    
    const userForm = document.getElementById('userForm');
    if (!userForm) {
        console.error('❌ No se encontró el formulario userForm');
        return;
    }

    // Clonar el formulario para eliminar todos los event listeners
    const newForm = userForm.cloneNode(true);
    userForm.parentNode.replaceChild(newForm, userForm);
    
    console.log('✅ Formulario clonado y reemplazado');

    // Agregar nuestro propio event listener
    const currentForm = document.getElementById('userForm');
    currentForm.addEventListener('submit', function(event) {
        console.log('🎯 Formulario enviado - EJECUTANDO IMC');
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        
        // Ejecutar nuestra función
        handleIMCForm();
        
        return false;
    });

    // Agregar botón Cancelar
    addCancelButton();

    console.log('✅ Event listener del IMC configurado');
}

// Agregar botón Cancelar al formulario
function addCancelButton() {
    const form = document.getElementById('userForm');
    if (!form) return;

    // Verificar si ya existe el botón cancelar
    const existingCancelBtn = document.getElementById('cancelForm');
    if (existingCancelBtn) return;

    // Crear botón cancelar
    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.id = 'cancelForm';
    cancelButton.className = 'btn-secondary';
    cancelButton.textContent = 'Cancelar';
    cancelButton.style.marginLeft = '10px';
    cancelButton.style.marginTop = '10px';

    // Agregar evento al botón cancelar
    cancelButton.addEventListener('click', function() {
        console.log('❌ Cancelando creación de perfil...');
        clearForm();
        showHeroPage();
    });

    // Encontrar el botón submit y agregar cancelar al lado
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.parentNode.appendChild(cancelButton);
    } else {
        form.appendChild(cancelButton);
    }

    console.log('✅ Botón Cancelar agregado');
}

// Limpiar formulario
function clearForm() {
    document.getElementById('userForm').reset();
    console.log('📝 Formulario limpiado');
}

// Mostrar página principal
function showHeroPage() {
    console.log('🏠 Mostrando página principal...');
    
    // Ocultar todas las secciones
    const sectionsToHide = [
        '#userProfiles', 
        '#personalData',
        '#profileResults',
        '#weeklyCalendar'
    ];
    
    sectionsToHide.forEach(selector => {
        const element = document.querySelector(selector);
        if (element) element.classList.add('hidden');
    });

    // Mostrar hero
    const hero = document.querySelector('.hero-modern');
    if (hero) hero.classList.remove('hidden');
}

// Función principal del IMC
function handleIMCForm() {
    console.log('📊 Iniciando cálculo IMC...');
    
    // Obtener valores del formulario
    const name = document.getElementById('name').value.trim();
    const age = parseInt(document.getElementById('age').value);
    const height = parseInt(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const gender = document.getElementById('gender').value;
    const activityLevel = document.getElementById('activityLevel').value;
    const goal = document.getElementById('goal').value;

    console.log('Datos:', { name, age, height, weight, gender, activityLevel, goal });

    // Validaciones
    if (!name || !gender || !activityLevel || !goal) {
        alert('Por favor completa todos los campos');
        return;
    }

    if (age <= 0 || height <= 0 || weight <= 0) {
        alert('Por favor ingresa valores válidos');
        return;
    }

    try {
        // Cálculos simples del IMC
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        const roundedBMI = Math.round(bmi * 10) / 10;

        // Clasificación del IMC
        let bmiCategory, bmiColor, bmiDescription;
        if (bmi < 18.5) {
            bmiCategory = 'Bajo peso';
            bmiColor = 'bmi-underweight';
            bmiDescription = 'Tu peso está por debajo del rango saludable';
        } else if (bmi < 25) {
            bmiCategory = 'Peso normal';
            bmiColor = 'bmi-normal';
            bmiDescription = '¡Felicidades! Tu peso está en el rango saludable';
        } else if (bmi < 30) {
            bmiCategory = 'Sobrepeso';
            bmiColor = 'bmi-overweight';
            bmiDescription = 'Tu peso está por encima del rango saludable';
        } else {
            bmiCategory = 'Obesidad';
            bmiColor = 'bmi-obese';
            bmiDescription = 'Tu peso está significativamente por encima del rango saludable';
        }

        // Calorías basales (fórmula Mifflin-St Jeor)
        let basalCalories;
        if (gender === 'male') {
            basalCalories = 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            basalCalories = 10 * weight + 6.25 * height - 5 * age - 161;
        }

        // Ajustar por actividad
        const activityFactors = {
            sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9
        };
        
        let dailyCalories = Math.round(basalCalories * activityFactors[activityLevel]);

        // Ajustar por objetivo
        if (goal === 'lose_weight') dailyCalories -= 500;
        if (goal === 'gain_muscle') dailyCalories += 300;

        // Asegurar mínimo de calorías
        const minCalories = gender === 'male' ? 1500 : 1200;
        dailyCalories = Math.max(dailyCalories, minCalories);

        // Peso ideal
        const minIdeal = Math.round(18.5 * (heightInMeters * heightInMeters));
        const maxIdeal = Math.round(24.9 * (heightInMeters * heightInMeters));
        const recommendedIdeal = Math.round((minIdeal + maxIdeal) / 2);

        // Calcular progreso
        const weightDifference = recommendedIdeal - weight;
        const absoluteDifference = Math.abs(weightDifference);
        const weeklyChange = goal === 'gain_muscle' ? 0.3 : goal === 'lose_weight' ? 0.7 : 0.5;
        const weeksNeeded = Math.max(1, Math.ceil(absoluteDifference / weeklyChange));
        const monthsNeeded = Math.ceil(weeksNeeded / 4);

        console.log('Cálculos completados:', { 
            bmi: roundedBMI, 
            category: bmiCategory,
            calories: dailyCalories,
            idealWeight: recommendedIdeal 
        });

        // Mostrar resultados
        showIMCResults({
            name,
            age,
            height,
            weight,
            bmi: roundedBMI,
            bmiCategory,
            bmiColor,
            bmiDescription,
            dailyCalories,
            idealWeight: recommendedIdeal,
            minIdeal,
            maxIdeal,
            goal,
            gender,
            activityLevel,
            weightDifference,
            weeksNeeded,
            monthsNeeded
        });

    } catch (error) {
        console.error('Error en cálculos:', error);
        alert('Error en los cálculos. Verifica los datos.');
    }
}

// CORRECCIÓN DEL MARCADOR DE IMC - POSICIÓN EXACTA
function calculateExactBMIPosition(bmi) {
    console.log(`🎯 Calculando posición exacta para IMC: ${bmi}`);
    
    // Escala real del IMC en la barra visual:
    // Bajo peso: <18.5 (0-25% de la barra)
    // Normal: 18.5-24.9 (25-60% de la barra)  
    // Sobrepeso: 25-29.9 (60-85% de la barra)
    // Obesidad: ≥30 (85-100% de la barra)
    
    let position;
    
    if (bmi < 18.5) {
        // Bajo peso: 0% a 25%
        position = (bmi / 18.5) * 25;
    } else if (bmi < 25) {
        // Normal: 25% a 60%
        position = 25 + ((bmi - 18.5) / 6.5) * 35;
    } else if (bmi < 30) {
        // Sobrepeso: 60% a 85%
        position = 60 + ((bmi - 25) / 5) * 25;
    } else {
        // Obesidad: 85% a 100%
        position = 85 + Math.min(((bmi - 30) / 15) * 15, 15);
    }
    
    // Limitar entre 2% y 98%
    position = Math.max(2, Math.min(98, position));
    
    console.log(`📍 IMC ${bmi} → Posición: ${position}%`);
    return position;
}

// Mostrar resultados del IMC
function showIMCResults(data) {
    console.log('📈 Mostrando resultados IMC...');
    
    // Ocultar TODAS las secciones visibles
    const sectionsToHide = [
        '.hero-modern',
        '#userProfiles', 
        '#personalData',
        '#weeklyCalendar'
    ];
    
    sectionsToHide.forEach(selector => {
        const element = document.querySelector(selector);
        if (element) {
            element.classList.add('hidden');
            console.log(`👁️ Ocultando: ${selector}`);
        }
    });

    // Llenar datos en el perfil
    document.getElementById('profile-name').textContent = data.name;
    document.getElementById('profile-age').textContent = `${data.age} años`;
    document.getElementById('profile-height').textContent = `${data.height} cm`;
    document.getElementById('profile-weight').textContent = `${data.weight} kg`;
    
    document.getElementById('bmi-value').textContent = data.bmi;
    document.getElementById('bmi-category').textContent = data.bmiCategory;
    document.getElementById('bmi-category').className = `bmi-category ${data.bmiColor}`;
    document.getElementById('bmi-description').textContent = data.bmiDescription;
    
    document.getElementById('ideal-weight').textContent = data.idealWeight;
    document.getElementById('weight-range').textContent = `Rango saludable: ${data.minIdeal} - ${data.maxIdeal} kg`;
    document.getElementById('current-weight-display').textContent = `${data.weight} kg`;
    document.getElementById('target-weight-display').textContent = `${data.idealWeight} kg`;
    
    document.getElementById('daily-calories').textContent = data.dailyCalories.toLocaleString();
    
    let goalText = '';
    if (data.goal === 'lose_weight') goalText = 'Déficit calórico para perder peso';
    else if (data.goal === 'gain_muscle') goalText = 'Superávit calórico para ganar músculo';
    else goalText = 'Mantenimiento calórico';
    
    document.getElementById('calorie-goal').textContent = goalText;

    // Calcular diferencia de peso
    const differenceText = data.weightDifference > 0 ? `+${data.weightDifference} kg` : `${data.weightDifference} kg`;
    document.getElementById('progress-target').textContent = `${data.idealWeight} kg`;
    document.getElementById('progress-difference').textContent = differenceText;
    
    // Tiempo estimado
    let timeEstimate;
    if (data.weeksNeeded <= 4) {
        timeEstimate = `${data.weeksNeeded} semana${data.weeksNeeded > 1 ? 's' : ''}`;
    } else {
        timeEstimate = `${data.monthsNeeded} mes${data.monthsNeeded > 1 ? 'es' : ''}`;
    }
    document.getElementById('progress-time').textContent = timeEstimate;

    // POSICIONAR EL MARCADOR DE IMC - CORRECCIÓN EXACTA
    const bmiMarker = document.getElementById('bmi-marker');
    if (bmiMarker) {
        const position = calculateExactBMIPosition(data.bmi);
        bmiMarker.style.left = `${position}%`;
        bmiMarker.style.display = 'block';
        console.log(`✅ Marcador posicionado en: ${position}%`);
    } else {
        console.error('❌ No se encontró el marcador de IMC');
    }

    // Mostrar la sección de resultados
    const profileResults = document.getElementById('profileResults');
    if (profileResults) {
        profileResults.classList.remove('hidden');
        console.log('✅ Resultados IMC mostrados correctamente');
        
        // Scroll a los resultados
        setTimeout(() => {
            profileResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    } else {
        console.error('❌ No se encontró la sección profileResults');
    }

    // Guardar en localStorage
    saveToLocalStorage(data);
}

// Guardar en localStorage - VERSIÓN CORREGIDA
function saveToLocalStorage(data) {
    try {
        console.log('💾 Guardando perfil en localStorage...');
        
        const profileData = {
            id: Date.now().toString(),
            name: data.name,
            age: data.age,
            height: data.height,
            weight: data.weight,
            targetWeight: data.idealWeight,
            calories: data.dailyCalories,
            createdAt: new Date().toISOString(),
            preferences: {
                dietType: 'balanced',
                allergies: '',
                dislikes: '',
                preferences: '',
                calories: data.dailyCalories
            },
            mealsData: {
                monday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [] },
                tuesday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [] },
                wednesday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [] },
                thursday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [] },
                friday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [] },
                saturday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [] },
                sunday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [] }
            },
            imcData: {
                bmi: data.bmi,
                bmiCategory: data.bmiCategory,
                idealWeight: { min: data.minIdeal, max: data.maxIdeal, recommended: data.idealWeight },
                gender: data.gender,
                activityLevel: data.activityLevel,
                goal: data.goal,
                lastUpdated: new Date().toISOString()
            }
        };

        // Cargar perfiles existentes usando la misma clave que el script principal
        const existingProfiles = JSON.parse(localStorage.getItem('nutriplan_user_profiles') || '[]');
        console.log(`📁 Perfiles existentes antes de guardar: ${existingProfiles.length}`);
        
        // Buscar si ya existe un perfil con este nombre
        const existingIndex = existingProfiles.findIndex(p => p.name.toLowerCase() === data.name.toLowerCase());
        
        if (existingIndex !== -1) {
            // Actualizar perfil existente
            existingProfiles[existingIndex] = profileData;
            console.log(`✏️ Actualizando perfil existente: ${data.name}`);
        } else {
            // Agregar nuevo perfil
            existingProfiles.push(profileData);
            console.log(`➕ Agregando nuevo perfil: ${data.name}`);
        }
        
        // Guardar en localStorage - USANDO LA MISMA CLAVE
        localStorage.setItem('nutriplan_user_profiles', JSON.stringify(existingProfiles));
        localStorage.setItem('nutriplan_current_user', JSON.stringify(profileData));
        
        console.log(`✅ Perfil guardado correctamente. Total de perfiles: ${existingProfiles.length}`);
        
        // FORZAR ACTUALIZACIÓN DE LA INTERFAZ SI ESTÁ EN LA SECCIÓN DE PERFILES
        setTimeout(() => {
            if (!document.getElementById('userProfiles').classList.contains('hidden')) {
                window.location.reload();
            }
        }, 1000);
        
    } catch (error) {
        console.error('❌ Error guardando en localStorage:', error);
        alert('Error al guardar el perfil. Inténtalo nuevamente.');
    }
}

// Agregar botón "Ver mi IMC" al calendario
function addViewIMCButton() {
    console.log('🔘 Agregando botón Ver mi IMC al calendario...');
    
    const calendarActions = document.querySelector('.calendar-actions');
    if (!calendarActions) {
        console.error('❌ No se encontró calendar-actions');
        return;
    }

    // Verificar si ya existe el botón
    const existingButton = document.getElementById('viewIMCButton');
    if (existingButton) return;

    // Crear botón "Ver mi IMC"
    const viewIMCButton = document.createElement('button');
    viewIMCButton.id = 'viewIMCButton';
    viewIMCButton.className = 'btn-secondary';
    viewIMCButton.innerHTML = '<i class="fas fa-chart-line"></i> Ver mi IMC';
    
    // Agregar evento al botón
    viewIMCButton.addEventListener('click', function() {
        console.log('📊 Navegando a vista IMC...');
        showIMCFromCalendar();
    });

    // Insertar después del botón "Preferencias"
    calendarActions.insertBefore(viewIMCButton, calendarActions.children[1]);
    
    console.log('✅ Botón "Ver mi IMC" agregado al calendario');
}

// Mostrar IMC desde el calendario
function showIMCFromCalendar() {
    console.log('🔄 Mostrando IMC desde calendario...');
    
    // Ocultar calendario
    document.getElementById('weeklyCalendar').classList.add('hidden');
    
    // Mostrar perfil de IMC
    const profileResults = document.getElementById('profileResults');
    if (profileResults) {
        profileResults.classList.remove('hidden');
        
        // Cargar datos del usuario actual
        const currentUser = JSON.parse(localStorage.getItem('nutriplan_current_user') || '{}');
        if (currentUser && currentUser.imcData) {
            console.log('📋 Cargando datos IMC del usuario actual:', currentUser.name);
            
            // Actualizar la interfaz con los datos guardados
            document.getElementById('profile-name').textContent = currentUser.name;
            document.getElementById('profile-age').textContent = `${currentUser.age} años`;
            document.getElementById('profile-height').textContent = `${currentUser.height} cm`;
            document.getElementById('profile-weight').textContent = `${currentUser.weight} kg`;
            
            document.getElementById('bmi-value').textContent = currentUser.imcData.bmi;
            document.getElementById('bmi-category').textContent = currentUser.imcData.bmiCategory;
            document.getElementById('bmi-category').className = `bmi-category bmi-${currentUser.imcData.bmiCategory.toLowerCase().replace(' ', '-')}`;
            
            document.getElementById('ideal-weight').textContent = currentUser.imcData.idealWeight.recommended;
            document.getElementById('weight-range').textContent = `Rango saludable: ${currentUser.imcData.idealWeight.min} - ${currentUser.imcData.idealWeight.max} kg`;
            document.getElementById('current-weight-display').textContent = `${currentUser.weight} kg`;
            document.getElementById('target-weight-display').textContent = `${currentUser.targetWeight} kg`;
            
            document.getElementById('daily-calories').textContent = currentUser.calories.toLocaleString();
            
            // Posicionar marcador de IMC
            const bmiMarker = document.getElementById('bmi-marker');
            if (bmiMarker && currentUser.imcData.bmi) {
                const position = calculateExactBMIPosition(currentUser.imcData.bmi);
                bmiMarker.style.left = `${position}%`;
                console.log(`📍 Marcador IMC posicionado en: ${position}%`);
            }
        }
        
        // Scroll a la sección
        setTimeout(() => {
            profileResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}

// Configurar botones del perfil
function setupProfileButtons() {
    console.log('🔘 Configurando botones del perfil...');
    
    // Botón Editar
    const editBtn = document.getElementById('editProfile');
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            console.log('✏️ Editando perfil...');
            document.getElementById('profileResults').classList.add('hidden');
            document.getElementById('personalData').classList.remove('hidden');
            clearForm(); // Limpiar formulario al editar
        });
    } else {
        console.error('❌ No se encontró el botón editProfile');
    }

    // Botón Guardar
    const saveBtn = document.getElementById('saveProfile');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            alert('✅ Perfil guardado correctamente');
        });
    } else {
        console.error('❌ No se encontró el botón saveProfile');
    }

    // Botón Comenzar Plan
    const startBtn = document.getElementById('startPlan');
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            console.log('📅 Iniciando plan nutricional...');
            
            // Ocultar todo
            document.querySelector('.hero-modern')?.classList.add('hidden');
            document.getElementById('userProfiles')?.classList.add('hidden');
            document.getElementById('personalData')?.classList.add('hidden');
            document.getElementById('profileResults')?.classList.add('hidden');
            
            // Mostrar calendario
            const calendar = document.getElementById('weeklyCalendar');
            if (calendar) {
                calendar.classList.remove('hidden');
                
                // Actualizar nombre en calendario
                const userName = document.getElementById('current-user-name');
                const profileName = document.getElementById('profile-name');
                if (userName && profileName) {
                    userName.textContent = profileName.textContent;
                }
                
                // Agregar botón Ver mi IMC al calendario
                setTimeout(addViewIMCButton, 100);
                
                console.log('✅ Calendario mostrado');
            }
        });
    } else {
        console.error('❌ No se encontró el botón startPlan');
    }
}

// Inicialización
function initIMC() {
    console.log('🎬 INICIANDO IMC...');
    
    // Esperar a que el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(() => {
                replaceFormBehavior();
                setupProfileButtons();
                // NO prellenar el formulario - debe estar vacío para nuevo perfil
            }, 500);
        });
    } else {
        setTimeout(() => {
            replaceFormBehavior();
            setupProfileButtons();
            // NO prellenar el formulario - debe estar vacío para nuevo perfil
        }, 500);
    }
}

// Iniciar automáticamente
initIMC();

console.log('✅ IMC.JS LISTO - Esperando interacción...');