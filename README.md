# 🎭 Playwright Automation Practice

Proyecto de automatización de pruebas end-to-end desarrollado con **Playwright** y **TypeScript**, aplicando buenas prácticas de QA Automation como el patrón **Page Object Model (POM)**.

## 🎯 Sobre el proyecto

Suite de pruebas automatizadas que valida flujos funcionales de aplicaciones web, con foco en la mantenibilidad y escalabilidad del código de testing.

## 🛠️ Tecnologías y herramientas

- **Playwright** — framework de automatización end-to-end
- **TypeScript** — tipado estático para tests más robustos
- **Page Object Model** — patrón de diseño para organizar el código
- **Allure Reports** — generación de reportes de resultados

## 📁 Estructura del proyecto

tests/
├── pageobjects/        # Page Objects (ej: LoginPage)
│   └── LoginPage.ts
├── example.spec.ts     # Tests de ejemplo
├── saucedemo3.spec.ts  # Tests sobre SauceDemo
└── test-1 a test-4.spec.ts  # Casos de prueba
playwright.config.ts    # Configuración de Playwright

## 🚀 Cómo ejecutar los tests

```bash
# Instalar dependencias
npm install

# Ejecutar todos los tests
npx playwright test

# Ejecutar en modo visual (con interfaz)
npx playwright test --headed

# Ver el reporte
npx playwright show-report
```

## 📌 Conceptos aplicados

- Diseño de casos de prueba automatizados
- Patrón Page Object Model para reutilización y mantenibilidad
- Localización de elementos y aserciones
- Generación de reportes de ejecución

## 👤 Autora

**Yarileth Oropeza** — QA & Producto
En formación continua en QA Automation | +15 años en tecnología y Retail
[LinkedIn](https://www.linkedin.com/in/yarileth-oropeza-calatayud-7357a685/)

---
*Proyecto de práctica desarrollado como parte de mi formación en automatización de pruebas.*