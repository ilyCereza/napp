<div align="center">

# [NOMBRE DE LA UNIVERSIDAD / FACULTAD]

### [CARRERA]
### [MATERIA]

---

<br>

# DOCUMENTO TÉCNICO

## Desarrollo de una aplicación móvil sobre leyes de los gases: *Nao's Lab*

### Calculadora, guía interactiva y simulador móvil de gases ideales y gases reales (Ecuación de Van der Waals)

<br>

---

**Integrantes del equipo:**
[INTEGRANTES DEL EQUIPO]

**Docente:**
[DOCENTE]

**Lugar y fecha:**
[LUGAR Y FECHA]

</div>

---

## Tabla de contenido

1. [Portada](#nombre-de-la-universidad--facultad)
2. [Introducción](#2-introducción)
3. [Objetivo de la aplicación](#3-objetivo-de-la-aplicación)
4. [Desarrollo de la aplicación](#4-desarrollo-de-la-aplicación)
   - [4.1 Software utilizado](#41-software-utilizado)
   - [4.2 Lenguaje de programación empleado](#42-lenguaje-de-programación-empleado)
   - [4.3 Diseño de interfaz (UI/UX)](#43-diseño-de-interfaz-uiux)
   - [4.4 Estructura de programación](#44-estructura-de-programación)
   - [4.5 Fórmulas implementadas](#45-fórmulas-implementadas)
   - [4.6 Algoritmos utilizados](#46-algoritmos-utilizados)
5. [Funcionamiento de la aplicación](#5-funcionamiento-de-la-aplicación)
6. [Resultados y pruebas](#6-resultados-y-pruebas)
   - [6.1 Metodología aplicada para las pruebas](#61-metodología-aplicada-para-las-pruebas)
   - [6.2 Tabla de resultados obtenidos](#62-tabla-de-resultados-obtenidos)
   - [6.3 Gráficas de aceptación y satisfacción de los usuarios](#63-gráficas-de-aceptación-y-satisfacción-de-los-usuarios)
   - [6.4 Análisis e interpretación de los datos recopilados](#64-análisis-e-interpretación-de-los-datos-recopilados)
   - [6.5 Principales comentarios y áreas de mejora identificadas](#65-principales-comentarios-y-áreas-de-mejora-identificadas)
   - [6.6 Conclusiones sobre la funcionalidad y utilidad de la aplicación](#66-conclusiones-sobre-la-funcionalidad-y-utilidad-de-la-aplicación)
   - [6.7 Evidencias visuales de pruebas y encuesta](#67-evidencias-visuales-de-pruebas-y-encuesta)
7. [Conclusiones](#7-conclusiones)

---

## 2. Introducción

El estudio del comportamiento termodinámico de los gases constituye uno de los pilares fundamentales de la fisicoquímica y de diversas ramas de la ingeniería. A diferencia de los sólidos y los líquidos, la fase gaseosa exhibe una elevada compresibilidad y una respuesta altamente sensible ante variaciones de presión ($P$), volumen ($V$), temperatura absoluta ($T$) y cantidad de sustancia ($n$). Para describir cuantitativamente dichas relaciones se formularon históricamente las leyes empíricas clásicas: la **Ley de Boyle-Mariotte** (procesos isotérmicos), la **Ley de Charles** (procesos isobáricos) y la **Ley de Gay-Lussac** (procesos isocóricos). La integración de estas tres relaciones da origen a la **Ley Combinada de los Gases**, y su unificación con el principio de Avogadro conduce a la **Ecuación de Estado de los Gases Ideales** ($PV = nRT$).

No obstante, el modelo de gas ideal descansa sobre dos idealizaciones teóricas: supone que las moléculas poseen un volumen propio despreciable y que no existen fuerzas intermoleculares atractivas ni repulsivas entre ellas. Aunque dicha aproximación resulta altamente precisa a bajas presiones y temperaturas moderadas o elevadas, los gases reales presentan desviaciones significativas al incrementarse la presión o disminuir la temperatura hacia la cercanía del punto crítico. Para modelar este comportamiento no ideal se emplea la **Ecuación de Estado de Van der Waals**, la cual introduce dos parámetros empíricos característicos de cada sustancia: la constante $a$, que corrige la reducción de presión debida a las fuerzas intermoleculares atractivas ($\frac{an^2}{V^2}$), y la constante $b$ o covolumen molecular, que descuenta el volumen físico ocupado por las propias moléculas ($V - nb$).

En el ámbito de la ingeniería y la industria moderna, el dominio de estas ecuaciones es indispensable para el diseño, operación y seguridad de procesos críticos, entre los cuales destacan:

* **Procesos químicos y diseño de reactores:** dimensionamiento de reactores en fase gas, balances molares en síntesis industrial (como la producción de amoniaco o metano) y control de presiones de operación.
* **Compresión, transporte y almacenamiento de gases:** cálculo de tanques de alta presión, gasoductos, compresores multietapa y evaluación del factor de compresibilidad ($Z = \frac{PV}{nRT}$) para prevenir sobredimensionamientos o fallas estructurales.
* **Sistemas neumáticos e hidráulicos:** estimación de cambios de presión y volumen en actuadores, pistones, bombas de vacío y acumuladores presurizados.
* **Refrigeración y criogenia:** análisis de fluidos refrigerantes (como $\text{NH}_3$ o $\text{CO}_2$) y predicción de desviaciones respecto al comportamiento ideal en ciclos de licuefacción.
* **Control de procesos térmicos y seguridad industrial:** predicción de incrementos de presión en recipientes rígidos sometidos a calentamiento (autoclaves, calderas, tanques criogénicos) y corrección de volúmenes a condiciones estándar.

A pesar de su relevancia práctica, en el entorno universitario la enseñanza de estas leyes suele enfrentar obstáculos recurrentes: los estudiantes cometen errores frecuentes al trabajar con escalas de temperatura relativas ($^\circ\text{C}$ o $^\circ\text{F}$) en lugar de la escala absoluta (Kelvin), confunden factores de conversión entre sistemas de unidades (`atm`, `kPa`, `Pa`, `mmHg`, `bar`, `psi`, `L`, `mL`, `m³`), presentan dificultades para visualizar cómo responde físicamente un sistema confinado al modificar una variable y encuentran una barrera algebraica al despejar el volumen ($V$) o la cantidad de sustancia ($n$) en la ecuación cúbica de Van der Waals.

En este contexto, la incorporación de herramientas móviles educativas multiplataforma —como **Nao's Lab**— responde a la necesidad de combinar rigor matemático, retroalimentación procedimental paso a paso, validación física preventiva y visualización interactiva en el dispositivo que el estudiante utiliza cotidianamente, fortaleciendo tanto la comprensión conceptual como la autonomía en el estudio de la fisicoquímica y la termodinámica.

---

## 3. Objetivo de la aplicación

### Objetivo general

Desarrollar y validar una aplicación móvil educativa multiplataforma (**Nao's Lab**) orientada a estudiantes universitarios que permita resolver, analizar paso a paso y simular visualmente problemas de las leyes de los gases ideales y de gases reales mediante la ecuación de Van der Waals, garantizando exactitud numérica, conversión automática de unidades y coherencia física en los resultados.

### Objetivos específicos

1. **Implementar seis módulos de cálculo independientes y completamente tipados** correspondientes a la Ley de Boyle, Ley de Charles, Ley de Gay-Lussac, Ley Combinada de los Gases, Ley de los Gases Ideales y Ecuación de Van der Waals, permitiendo seleccionar libremente cualquiera de las variables como incógnita.
2. **Integrar un motor de conversión automática de unidades y validación fisicoquímica** que transforme las magnitudes ingresadas al sistema base de cálculo (`atm`, `L`, `K`, `mol`), rechace condiciones físicamente inválidas ($T \le 0\text{ K}$, $P \le 0$, $V \le 0$, $n \le 0$, $V \le nb$) y señale interactivamente cada campo faltante o erróneo.
3. **Incorporar un método numérico robusto (Newton-Raphson con respaldo híbrido por bisección)** para resolver la ecuación cúbica de Van der Waals cuando el volumen ($V$) o los moles ($n$) constituyen la incógnita, incluyendo un catálogo predefinido de 10 gases reales, entrada manual de constantes $a$ y $b$, y el análisis del factor de compresibilidad $Z$.
4. **Proveer recursos didácticos integrados en cada módulo**, consistentes en un desglose procedimental en tres etapas (conversión, despeje y sustitución), teoría resumida con aplicaciones prácticas, casos de ejemplo precargables y un simulador visual interactivo (cilindro con pistón móvil, partículas térmicas, manómetro y termómetro).
5. **Evaluar la usabilidad, precisión funcional, rendimiento y utilidad académica de la aplicación** mediante pruebas de campo en dispositivos móviles con una muestra representativa de estudiantes universitarios, analizando los resultados estadísticos para fundamentar conclusiones y líneas de mejora.

### Problemática académica que resuelve

*Nao's Lab* atiende directamente tres fuentes de error frecuentes en cursos universitarios de química general, fisicoquímica y termodinámica:

1. **Abstracción de las relaciones $P$-$V$-$T$-$n$:** los ejercicios tradicionales en papel rara vez muestran de manera intuitiva cómo la compresión isotérmica, el calentamiento isobárico o la desviación real afectan la densidad molecular, la energía cinética y la presión del sistema.
2. **Errores sistemáticos en conversión de unidades:** omitir la conversión a temperatura absoluta ($K = {}^\circ\text{C} + 273.15$) o mezclar unidades de presión (`mmHg`, `kPa`, `bar`, `atm`) y volumen (`mL`, `L`, `m³`) invalida por completo el resultado aun cuando el despeje algebraico sea correcto.
3. **Complejidad algebraica de la ecuación de Van der Waals:** mientras que $P$ y $T$ admiten despeje explícito, el cálculo de $V$ o $n$ conduce a un polinomio de tercer grado cuya resolución manual resulta propensa a errores y consume tiempo valioso de análisis conceptual.

---

## 4. Desarrollo de la aplicación

La aplicación **Nao's Lab** se construyó siguiendo una arquitectura moderna basada en componentes independientes (*standalone components*) de Angular, programación reactiva mediante *Signals*, separación estricta entre la lógica fisicoquímica y la capa de presentación, y empaquetado nativo para Android mediante Capacitor.

### 4.1 Software utilizado

La Tabla 1 detalla las herramientas, frameworks y bibliotecas exactamente verificadas en el archivo de manifiesto `package.json`, la configuración de compilación Android (`android/variables.gradle`) y el flujo de integración continua del repositorio.

**Tabla 1.** *Herramientas, frameworks y versiones exactas utilizadas en el desarrollo de Nao's Lab.*

| Herramienta / Biblioteca | Versión exacta | Función principal en el proyecto |
| :--- | :--- | :--- |
| **Angular** (`@angular/core`, `common`, `forms`, `router`) | `22.2.5` | Framework principal SPA; componentes *standalone*, *Signals*, carga diferida (*lazy loading*) y formularios reactivos/bidireccionales. |
| **Angular CLI / Build** (`@angular/cli`, `@angular/build`) | `22.2.6` | Compilación de producción basada en `esbuild`/Vite (`application` builder) y ejecución de pruebas unitarias. |
| **Ionic Framework** (`@ionic/angular`) | `^9.0.0` | Contenedor móvil (`ion-app`, `ion-router-outlet`), estrategia de navegación móvil y compatibilidad táctil multiplataforma. |
| **Capacitor** (`@capacitor/core`, `cli`, `android`) | `8.6.2` | Puente nativo para empaquetar la aplicación web (`www/`) como proyecto nativo Android (`.apk`), junto con plugins `app` (`8.1.2`), `haptics` (`8.0.2`), `keyboard` (`8.0.6`) y `status-bar` (`8.0.4`). |
| **TypeScript** (`typescript`) | `~6.0.0` | Lenguaje principal con tipado estricto (`strict: true`, `strictTemplates: true`). |
| **TailwindCSS** (`tailwindcss`, `@tailwindcss/postcss`) | `^4.3.5` | Framework de utilidades CSS *mobile-first* con arquitectura de capas CSS (`@layer`). |
| **DaisyUI** (`daisyui`) | `^5.8.1` | Librería de componentes UI sobre TailwindCSS y motor del tema personalizado `smartsword`. |
| **RxJS** (`rxjs`) | `~7.8.0` | Suscripción a eventos de navegación del enrutador (`NavigationEnd`). |
| **Vitest + JSDOM** (`vitest`, `jsdom`) | `^5.1.0` / `^31.0.0` | Ejecutor de pruebas unitarias automatizadas (14 archivos de prueba, 28 pruebas verificadas). |
| **Playwright** (`@playwright/test`) | `^1.64.1` | Infraestructura configurada para pruebas *end-to-end* (E2E). |
| **ESLint + Prettier** (`eslint`, `angular-eslint`, `prettier`) | `^10.10.0` / `22.6.0` / `^3.9.10` | Análisis estático de código y formateo uniforme bajo reglas de Ionic/Angular. |
| **Android SDK / Gradle / JDK** | API `36` (min `24`) / JDK `21` | Compilación nativa del archivo `app-debug.apk` automatizada vía GitHub Actions (`.github/workflows/build-apk.yml`). |

### 4.2 Lenguaje de programación empleado

El núcleo lógico y visual del proyecto combina cuatro tecnologías complementarias:

1. **TypeScript (`~6.0.0`)** como lenguaje principal de programación de la lógica de negocio, modelos de datos, servicios de conversión, algoritmos numéricos y controladores de vistas. Se configuró con verificación estricta en `tsconfig.json` (`strict: true`, `noImplicitReturns: true`, `noPropertyAccessFromIndexSignature: true`, `strictTemplates: true`), lo que impide pasar unidades incompatibles o solicitar incógnitas inexistentes en tiempo de compilación.
2. **HTML5 con sintaxis moderna de plantillas Angular (`@if`, `@for`)** para construir vistas semánticas y accesibles (`role="alertdialog"`, `aria-modal`, `aria-label`) sin dependencias heredadas de directivas estructurales antiguas.
3. **CSS3 y SCSS con capas CSS (`@layer base`)** en `src/tailwind.css`. Las hojas base de Ionic (`core.css`, `normalize.css`, `structure.css`, `display.css`) se importaron explícitamente dentro de `layer(base)` antes de `@import "tailwindcss"`, evitando que estilos nativos de Ionic sobrescribieran las utilidades de Tailwind v4 o los componentes de DaisyUI.
4. **Java (AndroidX)** en `android/app/src/main/java/com/gaslab/app/MainActivity.java`, empleado específicamente para gestionar de forma nativa las áreas seguras de pantalla (*Edge-to-Edge*) en Android 15/16 mediante `WindowInsetsCompat` y `WindowInsetsControllerCompat`.

### 4.3 Diseño de interfaz (UI/UX)

El diseño de interfaz de *Nao's Lab* sigue un enfoque **mobile-first** con identidad visual propia definida mediante el tema personalizado **`smartsword`** de DaisyUI 5 en el espacio de color perceptual **OKLCH**:

* **Paleta cromática (`smartsword`, esquema oscuro):**
  * Superficies base: `base-100` (`oklch(28% 0.141 291.089)`, púrpura profundo para tarjetas), `base-200` (`oklch(38% 0.189 293.745)`, púrpura medio para contenedores internos y menú lateral) y `base-300` (`oklch(43% 0.232 292.759)`, violeta intenso para el lienzo general).
  * Color primario (`primary`): cian luminoso (`oklch(78% 0.154 211.53)`) asignado a acciones principales, encabezados de paso (`PASO 1`, `PASO 2`, `PASO 3`) y resultados clave.
  * Color de acento (`accent`): ámbar dorado (`oklch(82% 0.189 84.429)`) utilizado para resaltar la variable marcada como **INCÓGNITA**, las fórmulas principales y la sección dedicada de **Ejemplo práctico**.
  * Estados semánticos: verde (`success`) para pasos completos, amarillo (`warning`) para indicadores de datos faltantes y rojo coral (`error`) para alertas de validación y bordes de campo erróneo.
  * Identidad de arranque e ícono Android: fondo `#230E51` / `#250E56` coordinado con la ilustración de la mascota científica de *Nao's Lab* en el *Splash Screen* (duración mínima de 3 segundos con animación de entrada y desvanecimiento suave) y en los 74 recursos adaptativos generados para Android (`mipmap-*` y `drawable-*/splash.png`).
* **Tipografía:** se embebieron fuentes variables locales en `src/assets/fonts/`: **`Oswald`** para encabezados (`h1`–`h6`) aportando jerarquía visual compacta en pantallas estrechas, **`Manrope`** para cuerpo de texto garantizando alta legibilidad, y fuente monoespaciada (`font-mono`) para ecuaciones, unidades y valores numéricos.
* **Patrones de usabilidad móvil implementados:**
  * **Flujo guiado por pasos uniformes:** cada formulario divide el llenado en bloques numerados (`PASO 1`, `PASO 2`, `PASO 3`) con insignias homogéneas en color `primary`, textos instructivos claros y un contador dinámico (`Faltan X datos` $\rightarrow$ `✓ Completo`).
  * **Sección dedicada de ejemplo:** ubicada estratégicamente entre la tarjeta colapsable de teoría y el formulario de datos (`LawExampleComponent`), ofreciendo contexto del ejercicio y un botón de un toque (*"Ver ejemplo resuelto"*).
  * **Indicador de desplazamiento (`ScrollIndicatorComponent`):** incorpora una barra superior de progreso de lectura y una píldora flotante animada (*"Desliza hacia abajo"* / *"Ver resultados abajo"*) que avisa cuando existe contenido inferior y se oculta automáticamente al llegar al final.
  * **Validación centrada con redirección directa (`ErrorAlertComponent`):** al detectar datos faltantes o físicamente imposibles, muestra un diálogo modal centrado (`alertdialog`), resalta simultáneamente **todos** los campos faltantes en rojo (`FALTANTE` / `REVISAR`) y, al pulsar *"Ir al campo"*, desplaza suavemente el contenedor y enfoca de forma sincrónica el primer `<input>` pendiente.
  * **Compatibilidad con barras del sistema Android:** mediante `WindowInsetsCompat` (`systemBars | displayCutout | ime`) en `MainActivity.java` y respaldo CSS `env(safe-area-inset-*)`, la interfaz evita solapamientos con la barra de estado superior, la barra de navegación inferior (`◀ ● ■` o gestos) y el teclado virtual.

### 4.4 Estructura de programación

El proyecto adopta una organización modular por responsabilidades dentro de `src/app/`, utilizando carga diferida (*lazy loading*) por ruta para mantener el paquete inicial ligero y acelerar el arranque en dispositivos móviles:

```text
gas_laws_calculator_app/
├── .github/workflows/
│   └── build-apk.yml                    # Compilación automática de APK (Node 22 + JDK 21 + Android SDK 36)
├── android/                             # Proyecto nativo Capacitor Android (MainActivity.java, 74 íconos/splash)
├── assets/                              # Recursos fuente 1024×1024 y 2732×2732 para @capacitor/assets
├── docs/                                # Documentación técnica, script de gráficas y figuras PNG (300 DPI)
└── src/
    ├── index.html                       # Punto de entrada HTML + splash instantáneo pre-Angular
    ├── manifest.webmanifest             # Manifiesto PWA con íconos 192px, 512px y maskable
    ├── tailwind.css                     # Capas CSS de Ionic + TailwindCSS v4 + tema DaisyUI smartsword
    └── app/
        ├── app.component.{ts,html}      # Shell raíz: SplashScreen + Menu + ion-router-outlet
        ├── app.routes.ts                # Enrutamiento lazy-loaded con guards de primera visita
        ├── guards/
        │   └── bienvenida-guard.ts      # bienvenidaGuard (/home) y requiereBienvenidaGuard (rutas internas)
        ├── models/
        │   └── gas-laws.model.ts        # Interfaces tipadas (unidades, incógnitas, pasos, simulación, catálogo)
        ├── services/
        │   ├── unit-converter.service.ts  # Conversión bidireccional y formateo numérico
        │   └── gas-laws.service.ts        # Motor fisicoquímico de las 6 leyes + Newton-Raphson + catálogo
        ├── utils/
        │   └── focus-field.util.ts      # Enfoque sincrónico y scroll centrado al campo con error
        ├── home/
        │   └── home.page.{ts,html}      # Carrusel vertical de bienvenida (5 pasos interactivos)
        ├── componentes/
        │   ├── menu/                    # Barra superior con título dinámico y cajón lateral con acordeones
        │   ├── splash-screen/           # Pantalla de carga animada de 3 segundos
        │   ├── law-theory/              # Acordeón colapsable con fórmula, explicación y aplicaciones
        │   ├── law-example/             # Tarjeta contextual de ejemplo práctico precargable
        │   ├── calculation-steps/       # Tarjeta de resultado final + desglose en 3 pasos
        │   ├── gas-simulator/           # Simulador SVG interactivo (pistón, partículas, manómetro, termómetro)
        │   ├── scroll-indicator/        # Barra de progreso superior y píldora flotante de scroll
        │   └── error-alert/             # Diálogo modal de validación con botón "Ir al campo"
        └── paginas/
            ├── inicio/                  # Panel principal (dashboard) con acceso a las 6 leyes
            └── leyes/
                ├── boyle/inicio-boyle/
                ├── charles/inicio-charles/
                ├── gay/inicio-gay/
                ├── combinada/inicio-combinada/
                ├── ideales/inicio-ideales/
                └── van/inicio-van/
```

**Distribución de responsabilidades por capa:**

* **Modelos (`models/gas-laws.model.ts`):** definen contratos estrictos mediante uniones literales (`PressureUnit`, `VolumeUnit`, `TemperatureUnit`, `AmountUnit`, incógnitas por ley), `VariableInputValue<U>`, `CalculationResult` (incluyendo `errorField` y `errorFields`), `CalculationStep` y `SimulationData`.
* **Servicios (`services/`):** concentran el 100 % de la lógica fisicoquímica y matemática completamente desacoplada del DOM, permitiendo pruebas unitarias determinísticas en Vitest.
* **Guardias (`guards/bienvenida-guard.ts`):** garantizan que en la primera apertura de la aplicación el usuario visualice el tutorial de bienvenida (`/home`), almacenando `bienvenida_vista = 'true'` en `localStorage` para redirigir directamente a `/inicio` en aperturas posteriores (manteniendo acceso manual desde el menú mediante `?replay=true`).
* **Componentes compartidos (`componentes/`):** evitan duplicación de código entre las seis leyes al encapsular teoría, ejemplos, desglose procedimental, simulación SVG, alertas e indicador de scroll.

### 4.5 Fórmulas implementadas

Todos los cálculos internos se ejecutan en el sistema base estandarizado **$(\text{atm}, \text{L}, \text{K}, \text{mol})$** empleando la constante universal de los gases ideales definida en `GAS_CONSTANT_R`:

$$R = 0.082057366\ \frac{\text{L}\cdot\text{atm}}{\text{mol}\cdot\text{K}}$$

A continuación se detallan las ecuaciones principales y todos los despejes programados en `GasLawsService`:

#### 1. Ley de Boyle-Mariotte ($T$ y $n$ constantes)

$$P_1 V_1 = P_2 V_2$$

$$P_1 = \frac{P_2 V_2}{V_1}, \qquad V_1 = \frac{P_2 V_2}{P_1}, \qquad P_2 = \frac{P_1 V_1}{V_2}, \qquad V_2 = \frac{P_1 V_1}{P_2}$$

Además, se reporta la constante isotérmica $P \cdot V$ en $\text{atm}\cdot\text{L}$.

#### 2. Ley de Charles ($P$ y $n$ constantes)

$$\frac{V_1}{T_1} = \frac{V_2}{T_2}$$

$$V_1 = \frac{V_2 T_1}{T_2}, \qquad T_1 = \frac{V_1 T_2}{V_2}, \qquad V_2 = \frac{V_1 T_2}{T_1}, \qquad T_2 = \frac{V_2 T_1}{V_1}$$

Se reporta la relación isobárica $V/T$ en $\text{L}/\text{K}$.

#### 3. Ley de Gay-Lussac ($V$ y $n$ constantes)

$$\frac{P_1}{T_1} = \frac{P_2}{T_2}$$

$$P_1 = \frac{P_2 T_1}{T_2}, \qquad T_1 = \frac{P_1 T_2}{P_2}, \qquad P_2 = \frac{P_1 T_2}{T_1}, \qquad T_2 = \frac{P_2 T_1}{P_1}$$

Se reporta la relación isocórica $P/T$ en $\text{atm}/\text{K}$.

#### 4. Ley Combinada de los Gases ($n$ constante)

$$\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$$

$$P_1 = \frac{P_2 V_2 T_1}{T_2 V_1}, \qquad V_1 = \frac{P_2 V_2 T_1}{T_2 P_1}, \qquad T_1 = \frac{P_1 V_1 T_2}{P_2 V_2}$$

$$P_2 = \frac{P_1 V_1 T_2}{T_1 V_2}, \qquad V_2 = \frac{P_1 V_1 T_2}{T_1 P_2}, \qquad T_2 = \frac{P_2 V_2 T_1}{P_1 V_1}$$

Se reporta la constante combinada $(P\cdot V)/T$ en $(\text{atm}\cdot\text{L})/\text{K}$.

#### 5. Ley de los Gases Ideales

$$P V = n R T$$

$$P = \frac{n R T}{V}, \qquad V = \frac{n R T}{P}, \qquad n = \frac{P V}{R T}, \qquad T = \frac{P V}{n R}$$

Se reporta adicionalmente el volumen molar $V_m = \frac{V}{n}$ en $\text{L}/\text{mol}$.

#### 6. Ecuación de Van der Waals (Gases Reales)

$$\left(P + \frac{a n^2}{V^2}\right)(V - nb) = n R T$$

* **Despeje analítico para presión ($P$), válido para $V > nb$ y $P > 0$:**

$$P = \frac{n R T}{V - nb} - \frac{a n^2}{V^2}$$

* **Despeje analítico para temperatura absoluta ($T$), válido para $V > nb$:**

$$T = \frac{\left(P + \frac{a n^2}{V^2}\right)(V - nb)}{n R}$$

* **Resolución numérica para volumen ($V > nb$):** se determinan las raíces reales de la función cúbica $f(V) = 0$ usando su derivada analítica:

$$f(V) = \left(P + \frac{a n^2}{V^2}\right)(V - nb) - n R T = 0$$

$$f'(V) = P - \frac{a n^2}{V^2} + \frac{2 a b n^3}{V^3}$$

* **Resolución numérica para cantidad de sustancia ($0 < n < V/b$):** se resuelve $g(n) = 0$ mediante su derivada analítica:

$$g(n) = \left(P + \frac{a n^2}{V^2}\right)(V - nb) - n R T = 0$$

$$g'(n) = -P b - R T + \frac{2 a n}{V} - \frac{3 a b n^2}{V^2}$$

* **Métricas termodinámicas complementarias:** para cualquier incógnita resuelta en Van der Waals, el servicio calcula el **factor de compresibilidad** y la **desviación porcentual** respecto al modelo ideal:

$$Z = \frac{P V}{n R T}, \qquad \%\text{Desviación} = \frac{X_{\text{real}} - X_{\text{ideal}}}{|X_{\text{ideal}}|} \times 100$$

clasificando automáticamente el régimen dominante como fuerzas intermoleculares **atractivas** ($Z < 0.995$), comportamiento **prácticamente ideal** ($0.995 \le Z \le 1.005$) o predominio del volumen excluido / fuerzas **repulsivas** ($Z > 1.005$).

**Tabla 2.** *Catálogo de 10 gases reales predefinidos en `VAN_DER_WAALS_GASES` (adicionalmente se permite captura manual personalizada de $a$ y $b$).*

| Gas | Fórmula | Constante $a$ ($\text{L}^2\cdot\text{atm}/\text{mol}^2$) | Constante $b$ ($\text{L}/\text{mol}$) |
| :--- | :---: | :---: | :---: |
| Dióxido de carbono | $\text{CO}_2$ | `3.592` | `0.04267` |
| Nitrógeno | $\text{N}_2$ | `1.39` | `0.03913` |
| Oxígeno | $\text{O}_2$ | `1.36` | `0.03183` |
| Vapor de agua | $\text{H}_2\text{O}$ | `5.464` | `0.03049` |
| Amoniaco | $\text{NH}_3$ | `4.17` | `0.03707` |
| Metano | $\text{CH}_4$ | `2.253` | `0.04278` |
| Hidrógeno | $\text{H}_2$ | `0.2444` | `0.02661` |
| Helio | $\text{He}$ | `0.03412` | `0.0237` |
| Argón | $\text{Ar}$ | `1.345` | `0.03219` |
| Cloro | $\text{Cl}_2$ | `6.493` | `0.05622` |

**Tabla 3.** *Factores y ecuaciones de conversión implementados en `UnitConverterService` hacia y desde las unidades base.*

| Magnitud física | Unidad base | Unidad soportada | Conversión hacia unidad base | Conversión desde unidad base |
| :--- | :---: | :---: | :--- | :--- |
| **Presión ($P$)** | `atm` | `atm` | $P_{\text{atm}} = P$ | $P = P_{\text{atm}}$ |
| | | `kPa` | $P_{\text{atm}} = P / 101.325$ | $P = P_{\text{atm}} \times 101.325$ |
| | | `Pa` | $P_{\text{atm}} = P / 101\,325$ | $P = P_{\text{atm}} \times 101\,325$ |
| | | `mmHg` | $P_{\text{atm}} = P / 760$ | $P = P_{\text{atm}} \times 760$ |
| | | `bar` | $P_{\text{atm}} = P / 1.01325$ | $P = P_{\text{atm}} \times 1.01325$ |
| | | `psi` | $P_{\text{atm}} = P / 14.6959488$ | $P = P_{\text{atm}} \times 14.6959488$ |
| **Volumen ($V$)** | `L` | `L` | $V_{\text{L}} = V$ | $V = V_{\text{L}}$ |
| | | `mL` | $V_{\text{L}} = V \times 0.001$ | $V = V_{\text{L}} / 0.001$ |
| | | `m³` | $V_{\text{L}} = V \times 1000$ | $V = V_{\text{L}} / 1000$ |
| **Temperatura ($T$)** | `K` | `K` | $T_{\text{K}} = T$ | $T = T_{\text{K}}$ |
| | | `°C` | $T_{\text{K}} = T + 273.15$ | $T = T_{\text{K}} - 273.15$ |
| | | `°F` | $T_{\text{K}} = (T - 32)\cdot\frac{5}{9} + 273.15$ | $T = (T_{\text{K}} - 273.15)\cdot\frac{9}{5} + 32$ |
| **Cantidad ($n$)** | `mol` | `mol` | $n_{\text{mol}} = n$ | $n = n_{\text{mol}}$ |
| | | `mmol` | $n_{\text{mol}} = n \times 0.001$ | $n = n_{\text{mol}} / 0.001$ |

### 4.6 Algoritmos utilizados

#### Flujo general de validación, cálculo y simulación

```mermaid
flowchart TD
    A["Usuario selecciona incógnita e ingresa datos + unidades"] --> B["Pulsar Calcular"]
    B --> C["validateAndConvert() recorre todas las variables conocidas"]
    C --> D{"¿Todos los datos son finitos,\nT > 0 K y P, V, n > 0?"}
    D -- "No" --> E["Recopila TODOS los errorFields\ny genera mensaje descriptivo"]
    E --> F["Muestra ErrorAlert modal y marca\ncampos en rojo (FALTANTE / REVISAR)"]
    F --> G["Usuario pulsa 'Ir al campo' ->\nfocusFieldById() enfoca y centra scroll"]
    D -- "Sí" --> H{"¿Ecuación de Van der Waals\ncon incógnita V o n?"}
    H -- "No" --> I["Aplica despeje algebraico exacto\n(valida V > nb y P > 0 en VdW)"]
    H -- "Sí" --> J["Ejecuta Newton-Raphson con\nrespaldo híbrido por bisección"]
    I --> K["Convierte resultado de unidad base\na la unidad elegida por el usuario"]
    J --> K
    K --> L["Construye CalculationStep\n(3 pasos + notas termodinámicas)"]
    L --> M["Construye SimulationData\n(Estado 1/2 o Real vs. Ideal)"]
    M --> N["Renderiza tarjeta de resultado,\ndesglose y simulador SVG interactivo"]
```

#### Algoritmo híbrido de Newton-Raphson y bisección para Van der Waals

Para resolver el volumen real $V > nb$ (y de forma análoga $0 < n < V/b$) sin riesgo de divergencia ni convergencia hacia raíces no físicas en la zona de coexistencia, `solveVolumeNewtonRaphson()` implementa un esquema híbrido con tolerancia $\varepsilon = 10^{-10}$:

```text
ALGORITMO ResolverVolumenVanDerWaals(P, n, T, a, b):
  nb  <- n * b
  nRT <- n * R * T
  Si a == 0 y b == 0 entonces retornar nRT / P

  minV <- nb + max(1e-9, nb * 1e-9)
  V    <- max(nRT / P + nb, 1.5 * nb + 0.05)   // Semilla en fase vapor

  // Fase 1: Iteración directa de Newton-Raphson con amortiguamiento de frontera
  Para i = 1 hasta 100:
    fV <- (P + a*n^2 / V^2) * (V - nb) - nRT
    Si |fV| < 1e-10 entonces retornar (V, iteraciones = i)
    dfV <- P - a*n^2 / V^2 + 2*a*b*n^3 / V^3
    Si |dfV| < 1e-14 entonces salir del ciclo
    nextV <- V - fV / dfV
    Si nextV <= minV o no es finito entonces nextV <- (V + minV) / 2
    Si |nextV - V| < 1e-10 * max(1, |nextV|) y |f(nextV)| < 1e-6 entonces retornar nextV
    V <- nextV

  // Fase 2: Respaldo garantizado por Teorema del Valor Intermedio (bisección)
  // f(nb+) < 0 y f(V -> inf) > 0 garantiza raíz física en (minV, high)
  low <- minV; high <- max(2 * V_inicial, nb + 1)
  Mientras f(high) < 0: high <- high * 2
  Para i = 1 hasta 120:
    mid <- (low + high) / 2
    Si |f(mid)| < 1e-10 o (high - low)/2 < 1e-10 entonces retornar mid
    Si f(mid) < 0 entonces low <- mid sino high <- mid
  Retornar (low + high) / 2
```

#### Algoritmo de simulación visual reactiva (`GasSimulatorComponent`)

A partir de `SimulationData`, el simulador calcula mediante *computed Signals* las propiedades visuales del SVG en tiempo real:

1. **Posición del pistón (`chamberHeight` y `pistonBottomY`):** en procesos de dos estados (Boyle, Charles, Gay-Lussac, Combinada) se normaliza la altura de la cámara de gas entre 36 px y 128 px respecto a $\max(V_1, V_2)$; en un solo estado se aplica una escala logarítmica suave $\log_{10}(V + 1)$.
2. **Manómetro de aguja (`gaugeAngleDeg`):** rota la aguja entre $-65^\circ$ y $+65^\circ$ proporcionalmente a la presión en atmósferas.
3. **Termómetro y cinética molecular (`thermometerHeight`, `thermalColor`, `particleSpeedSec`):** mapea la temperatura absoluta $T$ (en K) tanto a la altura de la columna mercurial como al color térmico (`< 260 K` azul frío, `260–340 K` cian, `340–460 K` ámbar, `> 460 K` rojo coral) y a la frecuencia de vibración de las partículas CSS/SVG (cuya cantidad escala con $n$).
4. **Barra de compresibilidad $Z$ (exclusiva de Van der Waals):** posiciona un indicador sobre el intervalo visual $Z \in [0.4, 1.6]$ centrado en $Z = 1.0$, comparando en paralelo los valores Real vs. Ideal.

---

## 5. Funcionamiento de la aplicación

El flujo de interacción dentro de **Nao's Lab** está diseñado para acompañar al estudiante de principio a fin:

1. **Pantalla de carga (*Splash Screen*):** al abrir la aplicación se despliega la ilustración de *Nao's Lab* sobre fondo `#230E51` con barra de progreso animada durante 3 segundos antes de desvanecerse hacia la ruta inicial.
2. **Guía de bienvenida (primera apertura):** si es la primera vez que se ejecuta la app, `requiereBienvenidaGuard` redirige automáticamente a `/home`, presentando un carrusel vertical de 5 pasos que explica cómo elegir leyes, seleccionar la incógnita, aprovechar la conversión de unidades, interpretar los pasos y usar el simulador. Al pulsar *"Comenzar a calcular"* (u *"Omitir →"*), se guarda la preferencia local y en futuras sesiones la app ingresa directo al Panel Principal (pudiendo volver a consultarse desde el menú con *"Ver guía de bienvenida"*).
3. **Panel Principal (`/inicio`) y menú lateral (`☰`):** muestra las seis leyes agrupadas en *Leyes de Gases Ideales* y *Gases Reales* con su condición constante y fórmula principal. El cajón lateral deslizable permite cambiar de módulo en cualquier momento.
4. **Uso de cada módulo de ley:**
   * **Encabezado y teoría:** despliega el título, la ecuación principal y un acordeón colapsable (*TEORÍA*) con el fundamento fisicoquímico y aplicaciones prácticas.
   * **Sección de ejemplo práctico:** ubicada inmediatamente debajo de la teoría, muestra el contexto de un ejercicio típico y el botón *"Ver ejemplo resuelto"*, que precarga los datos y ejecuta el cálculo al instante.
   * **Captura guiada (`PASO 1`, `PASO 2`, `PASO 3`):** el usuario selecciona primero la incógnita (cuyo campo queda bloqueado con la etiqueta `INCÓGNITA` manteniendo activo su selector de unidad de salida), completa las variables conocidas en sus unidades originales y pulsa **Calcular**.
   * **Validación interactiva:** si falta algún dato o existe una inconsistencia física (como $-273.15\ ^\circ\text{C}$), se despliega un diálogo Alert centrado, se marcan en rojo todos los campos involucrados y al presionar *"Ir al campo"* la vista se desplaza automáticamente al primer input pendiente.
   * **Resultados, procedimiento y simulación:** al concluir un cálculo válido, la píldora flotante inferior indica *"Ver resultados abajo"*. Se muestran la tarjeta destacada del resultado, el procedimiento en 3 pasos y el simulador SVG interactivo (con alternador **Estado 1 / Estado 2** o panel **Gas Real vs. Gas Ideal**). Si el usuario cambia la unidad de la incógnita tras calcular, el resultado se reconvierte automáticamente.

> **[INSERTAR CAPTURA – Figura 1: Pantalla de carga (*Splash Screen*) y carrusel de bienvenida de *Nao's Lab*]**

> **[INSERTAR CAPTURA – Figura 2: Panel principal (`/inicio`) y menú lateral desplegable con las 6 leyes de los gases]**

> **[INSERTAR CAPTURA – Figura 3: Módulo de cálculo guiado (`PASO 1`, `PASO 2`, `PASO 3`) y alerta interactiva con marcado de campos faltantes]**

### Ejemplos resueltos verificados en la aplicación

#### Ejemplo 1: Ley Combinada de los Gases (cálculo de volumen final $V_2$)

* **Enunciado integrado en la app:** *Un globo meteorológico tiene $15\text{ L}$ de helio a $1.0\text{ atm}$ y $27\ ^\circ\text{C}$. Al subir, la presión cae a $0.45\text{ atm}$ y la temperatura a $-23\ ^\circ\text{C}$. ¿Cuál es su nuevo volumen?*
* **Incógnita seleccionada:** $V_2$ (en $\text{L}$).
* **Paso 1 — Conversión de datos al sistema base (`atm`, `L`, `K`):**
  * $P_1 = 1\text{ atm}$
  * $V_1 = 15\text{ L}$
  * $T_1 = 27\ ^\circ\text{C} \rightarrow 27 + 273.15 = 300.15\text{ K}$
  * $P_2 = 0.45\text{ atm}$
  * $T_2 = -23\ ^\circ\text{C} \rightarrow -23 + 273.15 = 250.15\text{ K}$
* **Paso 2 — Fórmula original y despeje:**

$$\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2} \quad \Longrightarrow \quad V_2 = \frac{P_1 \cdot V_1 \cdot T_2}{T_1 \cdot P_2}$$

* **Paso 3 — Sustitución y resultado final:**

$$V_2 = \frac{1 \cdot 15 \cdot 250.15}{300.15 \cdot 0.45} = 27.7806\text{ L}$$

* **Nota termodinámica desplegada:** constante combinada $(P \cdot V)/T = 0.05\ (\text{atm}\cdot\text{L})/\text{K}$; al alternar del Estado 1 al Estado 2 en el simulador se observa la expansión del pistón, la caída de presión en el manómetro y el enfriamiento en el termómetro.

> **[INSERTAR CAPTURA – Figura 4: Vista de resultado final y procedimiento paso a paso en la Ley Combinada de los Gases]**

> **[INSERTAR CAPTURA – Figura 5: Simulador visual interactivo (pistón móvil, partículas térmicas, manómetro y termómetro) alternando entre Estado 1 y Estado 2]**

#### Ejemplo 2: Ecuación de Van der Waals (cálculo numérico de volumen real $V$)

* **Enunciado integrado en la app:** *Determina el volumen real de $3.0\text{ mol}$ de $\text{CO}_2$ ($a = 3.592\text{ L}^2\cdot\text{atm}/\text{mol}^2$, $b = 0.04267\text{ L}/\text{mol}$) a $15\text{ atm}$ y $300\text{ K}$ usando Newton-Raphson.*
* **Incógnita seleccionada:** $V$ (en $\text{L}$), gas seleccionado del catálogo: Dióxido de carbono ($\text{CO}_2$).
* **Paso 1 — Datos en unidades base:**
  * $P = 15\text{ atm}$, $n = 3\text{ mol}$, $T = 300\text{ K}$, $a = 3.592\text{ L}^2\cdot\text{atm}/\text{mol}^2$, $b = 0.04267\text{ L}/\text{mol}$.
  * Covolumen molecular: $n \cdot b = 3 \times 0.04267 = 0.1280\text{ L}$.
* **Paso 2 — Ecuación original y formulación numérica:**

$$\left(P + \frac{a n^2}{V^2}\right)(V - nb) = n R T \quad \Longrightarrow \quad f(V) = \left(15 + \frac{3.592 \cdot 3^2}{V^2}\right)(V - 0.12801) - 3(0.082057366)(300) = 0$$

* **Paso 3 — Resolución por Newton-Raphson y comparación Real vs. Ideal:**
  * Semilla inicial en fase gaseosa: $V_0 = V_{\text{ideal}} + nb = 4.9234 + 0.1280 = 5.0515\text{ L}$.
  * Convergencia alcanzada en **4 iteraciones** con $|f(V)| < 10^{-10}$:

$$V_{\text{real}} = 4.5955\text{ L} \qquad \text{frente a} \qquad V_{\text{ideal}} = \frac{nRT}{P} = 4.9234\text{ L}$$

* **Análisis fisicoquímico desplegado por la app:**
  * **Factor de compresibilidad:** $Z = \frac{PV}{nRT} = 0.9334$.
  * **Desviación respecto al gas ideal:** $-6.66\ \%$.
  * **Interpretación:** dado que $Z < 1$, predominan las **fuerzas intermoleculares atractivas** entre las moléculas de $\text{CO}_2$, haciendo al gas más compresible (menor volumen) de lo que predice el modelo ideal.

> **[INSERTAR CAPTURA – Figura 6: Módulo de Van der Waals mostrando catálogo de gases reales, convergencia Newton-Raphson y panel comparativo Gas Real vs. Gas Ideal con factor $Z$]**

---

## 6. Resultados y pruebas

Previo a la evaluación con usuarios, la exactitud matemática del núcleo de cálculo fue verificada mediante una batería automatizada de **28 pruebas unitarias distribuidas en 14 archivos de prueba** (Vitest), abarcando conversiones de presión, volumen, temperatura y moles, validaciones de cero absoluto ($T \le 0\text{ K}$) y covolumen ($V \le nb$), el residual numérico $|f(V)| < 10^{-7}$ en Van der Waals, los guardias de bienvenida y el marcado/enfoque de campos faltantes en el DOM. Posteriormente se llevó a cabo la evaluación de campo con estudiantes universitarios.

### 6.1 Metodología aplicada para las pruebas

Para validar el desempeño real de **Nao's Lab** se diseñó una evaluación empírica de usabilidad, precisión percibida y valor pedagógico bajo el siguiente protocolo:

* **Muestra:** participación voluntaria y aleatoria de **$n = 23$ estudiantes universitarios únicos**, superando en **$+53.33\ \%$** el umbral mínimo establecido de 15 participantes.
* **Periodo de recolección:** del **29 de noviembre de 2026 (01:11 a. m. GMT-6)** al **30 de noviembre de 2026 (01:48 a. m. GMT-6)**.
* **Protocolo de prueba:** cada estudiante instaló o ejecutó la aplicación en su dispositivo móvil, recorrió la pantalla de bienvenida y el menú principal, probó la carga de ejemplos y la introducción manual de problemas con distintas unidades y casos de validación, y revisó el procedimiento paso a paso junto con la simulación visual.
* **Instrumento de medición:** formulario digital estructurado en Google Forms compuesto por **10 ítems**:
  * **5 ítems cuantitativos** en escala Likert de 1 a 5 (facilidad de uso y navegación, diseño de interfaz visual, comprensión de las leyes de los gases, velocidad y rendimiento, y utilidad académica).
  * **4 ítems categóricos** de verificación directa (claridad de guía y validación de datos, adaptación visual a pantalla móvil, exactitud percibida de cálculos/conversiones y nivel de recomendación).
  * **1 pregunta abierta opcional** para recopilar comentarios, observaciones y sugerencias de mejora, tratada bajo estricto anonimato.

### 6.2 Tabla de resultados obtenidos

El **promedio global combinado** considerando los cinco rubros cuantitativos fue de **4.63 / 5.00**, equivalente a un índice general de satisfacción del **92.70 %**.

**Tabla 4 (Tabla A).** *Resultados cuantitativos en escala Likert (1 a 5) obtenidos en la evaluación de Nao's Lab ($n = 23$).*

| Rubro evaluado | Media | Mediana | DE | Mín. | Máx. | 5 | 4 | 3 | 2 | 1 | Satisfacción (4 y 5) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Facilidad de uso y navegación** | **4.52** | 5.00 | 1.04 | 1 | 5 | 17 (73.91 %) | 4 (17.39 %) | 0 (0.00 %) | 1 (4.35 %) | 1 (4.35 %) | **91.30 %** (21/23) |
| **Diseño de interfaz visual** | **4.65** | 5.00 | 0.88 | 1 | 5 | 18 (78.26 %) | 4 (17.39 %) | 0 (0.00 %) | 0 (0.00 %) | 1 (4.35 %) | **95.65 %** (22/23) |
| **Comprensión de las leyes de los gases** | **4.61** | 5.00 | 0.58 | 3 | 5 | 15 (65.22 %) | 7 (30.43 %) | 1 (4.35 %) | 0 (0.00 %) | 0 (0.00 %) | **95.65 %** (22/23) |
| **Velocidad y rendimiento** | **4.61** | 5.00 | 0.78 | 2 | 5 | 17 (73.91 %) | 4 (17.39 %) | 1 (4.35 %) | 1 (4.35 %) | 0 (0.00 %) | **91.30 %** (21/23) |
| **Utilidad académica** | **4.78** | 5.00 | 0.67 | 2 | 5 | 20 (86.96 %) | 2 (8.70 %) | 0 (0.00 %) | 1 (4.35 %) | 0 (0.00 %) | **95.65 %** (22/23) |
| **Promedio global combinado** | **4.63** | **5.00** | — | — | — | — | — | — | — | — | **92.70 %** *(media/5)* |

**Tabla 5 (Tabla B).** *Resultados de los indicadores categóricos de validación funcional, responsividad y recomendación ($n = 23$).*

| Indicador evaluado | Categoría de respuesta | Frecuencia ($n$) | Porcentaje (%) |
| :--- | :--- | :---: | :---: |
| **Guía y validación de datos de entrada** | *"Sí, todo estuvo muy claro"* | 23 | **100.00 %** |
| | Otras respuestas / confusión | 0 | 0.00 % |
| **Adaptación visual a pantalla móvil** | *"Sí, se vio perfecto"* | 19 | **82.61 %** |
| | *"Casi todo bien, con algún detalle pequeño"* | 4 | **17.39 %** |
| | Problemas graves de visualización | 0 | 0.00 % |
| **Exactitud de cálculos y conversiones** | *"Sí, todo calculó bien"* | 23 | **100.00 %** |
| | Errores detectados / no verificado | 0 | 0.00 % |
| **Nivel de recomendación** | *"Sí, totalmente"* | 22 | **95.65 %** |
| | *"Tal vez"* | 1 | **4.35 %** |
| | Respuestas negativas (*"No"*) | 0 | 0.00 % |

### 6.3 Gráficas de aceptación y satisfacción de los usuarios

![Gráfica de promedios por rubro cuantitativo](graficas/grafica_promedios_rubros.png)

*Figura 7. Calificación promedio por rubro cuantitativo (escala Likert 1 a 5, $n = 23$) con línea de referencia en el promedio global combinado (4.63 / 5.00).*

![Gráfica de distribución porcentual Likert](graficas/grafica_distribucion_likert.png)

*Figura 8. Distribución porcentual apilada al 100 % de las puntuaciones de 1 a 5 por cada rubro evaluado y porcentaje acumulado de aceptación (calificaciones 4 y 5).*

![Gráfica de indicadores categóricos](graficas/grafica_indicadores_categoricos.png)

*Figura 9. Comparativa de los cuatro indicadores categóricos clave de calidad funcional, claridad de validaciones, responsividad móvil y recomendación ($n = 23$).*

### 6.4 Análisis e interpretación de los datos recopilados

El análisis conjunto de las métricas cuantitativas y categóricas evidencia un nivel de aceptación sobresaliente de **Nao's Lab**, destacando los siguientes hallazgos técnicos:

1. **Confiabilidad matemática y claridad de validaciones absolutas (100.00 %):** los 23 participantes (23/23) confirmaron tanto la exactitud de los cálculos y conversiones de unidades como la claridad de la guía al faltar datos. Este resultado valida en campo la arquitectura centralizada de `UnitConverterService`, `GasLawsService` y `ErrorAlertComponent`.
2. **Alto impacto académico percibido (4.78 / 5.00) y recomendación casi unánime (95.65 %):** la *Utilidad académica* obtuvo la media más alta de toda la evaluación, con el **86.96 %** (20/23) otorgando la puntuación máxima de 5 y el **95.65 %** recomendando totalmente la aplicación a otros compañeros (con **0.00 %** de rechazo).
3. **Consistencia sobresaliente en la comprensión conceptual (DE = 0.58):** el rubro *Comprensión de las leyes de los gases* registró la menor desviación estándar de todo el estudio (**0.58**), sin ninguna calificación inferior a 3 y con un **95.65 %** de aceptación (22/23). Esto demuestra que la combinación de procedimiento en 3 pasos, ejemplos precargados y simulador SVG produce un efecto pedagógico homogéneo entre los estudiantes.
4. **Interpretación estadística del caso atípico (*outlier*):** se observa que todos los rubros alcanzaron una **mediana de 5.00**; sin embargo, *Facilidad de uso y navegación* presentó la mayor dispersión (**DE = 1.04**, media = **4.52**), seguida de *Diseño de interfaz visual* (**DE = 0.88**, media = **4.65**). Al inspeccionar la distribución individual se identifica que **un único participante atípico** concentró las calificaciones más bajas del estudio (1 en facilidad de uso, 1 en diseño visual, 2 en utilidad académica, 3 en fluidez y *"Tal vez"* en recomendación). Resulta significativo que incluso dicho evaluador calificó favorablemente la comprensión de las leyes (**4/5**), confirmó el **100 %** de claridad en validaciones y el **100 %** de exactitud en los cálculos, señalando únicamente un detalle menor de acomodo en pantalla. Por consiguiente, la dispersión en usabilidad y diseño no refleja una falla estructural generalizada, sino sensibilidad puntual ante factores de dispositivo o preferencia visual individual.
5. **Responsividad móvil sólida con margen de refinamiento puntual:** el **82.61 %** (19/23) reportó una visualización perfecta y el **0.00 %** reportó problemas graves; el **17.39 %** restante (4/23) identificó detalles pequeños de acomodo, lo que constituye un punto concreto y accionable de mejora continua.

### 6.5 Principales comentarios y áreas de mejora identificadas

Se recopilaron **13 respuestas abiertas no vacías** de un total de 23 participantes (tasa de participación cualitativa del **56.52 %**), analizadas de forma estrictamente anónima:

#### Percepciones positivas destacadas
* **Facilidad de uso y claridad de la interfaz:** múltiples participantes destacaron el carácter intuitivo de la navegación y la presentación visual (*"me encantó la aplicación, es muy fácil de entender y utilizar"*, *"Muy funcional y fácil de usar"*, *"Buena interfaz y amigable con el usuario"*, *"muy completa y fácil de utilizar"*, *"Muy buena interfaz"*).
* **Valor académico y conversión de unidades:** se enfatizó la utilidad práctica del conversor integrado y el potencial institucional de la herramienta (*"es una app muy completa que facilita demasiado las conversiones y es una herramienta académica que si se implementara sería muy exitosa"*).
* **Reconocimiento a la calidad del desarrollo:** se recibieron valoraciones muy positivas respecto al esfuerzo técnico y aporte estudiantil (*"Muy buena app, excelente trabajo"*, *"Muy linda aplicación y con mucho trabajo detrás de ella"*, *"Que siga haciendo más aportes de este tipo para la comunidad universitaria"*).

#### Áreas de mejora concretas respaldadas por los datos
1. **Disponibilidad en ecosistema iOS (App Store):** un comentario solicitó explícitamente *"agreguenla apps store"*, lo que confirma interés por utilizar la aplicación más allá del ecosistema Android (ya viable a futuro aprovechando la misma base Capacitor mediante `@capacitor/ios`).
2. **Mayor variedad o intensidad cromática:** se sugirió incorporar *"Mas color"*, abriendo la oportunidad de ofrecer un selector de temas de DaisyUI (por ejemplo, modo claro académico y temas de mayor contraste cromático) conservando `smartsword` como identidad predeterminada.
3. **Ajuste fino de responsividad en pantallas pequeñas:** el **17.39 %** (4 usuarios) indicó *"Casi todo bien, con algún detalle pequeño"* en el acomodo en pantalla; se recomienda realizar pruebas sistemáticas en resoluciones ultra-compactas ($\le 360\text{ px}$ de ancho) y escalas de fuente aumentadas del sistema operativo.
4. **Optimización de curva de aprendizaje inicial y fluidez en dispositivos de gama de entrada:** dos respuestas puntuales (1 calificación de 2 y 1 de 1 en facilidad de uso; 1 de 2 en fluidez) sugieren simplificar aún más la densidad visual de las pantallas más largas (como Ley Combinada y Van der Waals) y reducir la carga de animaciones SVG continuas cuando el dispositivo tenga activado el modo de ahorro de energía o `prefers-reduced-motion`.

### 6.6 Conclusiones sobre la funcionalidad y utilidad de la aplicación

La evidencia cuantitativa y cualitativa recopilada demuestra que **Nao's Lab** cumple satisfactoriamente con los requerimientos funcionales, numéricos y pedagógicos planteados para el proyecto. La obtención de un **100.00 %** de exactitud percibida en cálculos y conversiones, un **100.00 %** de claridad en la validación de datos, un **95.65 %** de aceptación en comprensión y diseño visual, un **4.78 / 5.00** en utilidad académica y un **95.65 %** de recomendación directa acreditan que la aplicación opera de manera confiable en dispositivos móviles reales y aporta valor efectivo al aprendizaje universitario de las leyes de los gases y los gases reales.

### 6.7 Evidencias visuales de pruebas y encuesta

> **[INSERTAR CAPTURA – Figura 10: Fotografías de estudiantes universitarios ejecutando pruebas de campo de *Nao's Lab* en dispositivos móviles Android]**

> **[INSERTAR CAPTURA – Figura 11: Resumen oficial de respuestas cuantitativas y categóricas generado por Google Forms ($n = 23$)]**

> **[INSERTAR CAPTURA – Figura 12: Captura del flujo exitoso de compilación de `Naos-Lab-android-apk` en GitHub Actions e instalación del APK con el ícono de *Nao's Lab*]**

---

## 7. Conclusiones

El desarrollo de **Nao's Lab** permitió integrar de forma coherente competencias de ingeniería de software móvil multiplataforma con fundamentos rigurosos de fisicoquímica y termodinámica. Desde la perspectiva técnica, la adopción de Angular 22 con componentes *standalone* y *Signals*, Ionic 9, Capacitor 8, TailwindCSS 4 y DaisyUI 5, respaldada por tipado estricto en TypeScript y 28 pruebas unitarias automatizadas en Vitest, demostró ser una arquitectura robusta, mantenible y escalable. Asimismo, la resolución de retos reales de despliegue móvil —como el ordenamiento de capas CSS entre Ionic y Tailwind v4, el manejo nativo de márgenes *Edge-to-Edge* en Android 15/16 mediante `WindowInsetsCompat` y la compilación continua del APK en GitHub Actions— consolidó un producto instalable con estándares cercanos a producción.

Desde el enfoque disciplinar, traducir las seis ecuaciones de estado a algoritmos validados obligó a cuidar los límites físicos de cada modelo: la obligatoriedad de la escala absoluta Kelvin ($T > 0\text{ K}$), la consistencia dimensional en conversiones múltiples y la implementación de un método híbrido de Newton-Raphson con respaldo por bisección para garantizar convergencia en la fase gaseosa ($V > nb$) de la ecuación cúbica de Van der Waals, complementado con el análisis del factor de compresibilidad $Z$.

Los resultados obtenidos con la muestra de 23 estudiantes universitarios (promedio global de **4.63 / 5.00**, **92.70 %** de satisfacción general, **100 %** de exactitud en cálculos y validaciones, y **95.65 %** de recomendación) confirman que *Nao's Lab* constituye una herramienta didáctica eficaz para fortalecer la comprensión de los gases ideales y reales. Como líneas de trabajo futuro se plantea:

1. **Compilación y publicación para iOS (App Store)** reutilizando el mismo código fuente mediante Capacitor iOS.
2. **Gráficas interactivas de isotermas $P$-$V$** que permitan superponer visualmente la curva ideal frente a la isoterma de Van der Waals y su región crítica.
3. **Selector de temas de color** (incluyendo modo claro de alto contraste y opciones con mayor variedad cromática) y soporte para `prefers-reduced-motion`.
4. **Módulo independiente de conversor rápido de unidades** y exportación del procedimiento paso a paso a formato PDF para entregas académicas.
