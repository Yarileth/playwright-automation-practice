import { test, expect } from '@playwright/test'
import { LoginPage } from './pageobjects/LoginPage'
import { allure } from 'allure-playwright'

test('purchase an item 1', async ({ page }) => {
    
    // ===== Metadata de Allure =====
    await allure.epic('E-commerce')
    await allure.feature('Compra de productos')
    await allure.story('Usuario realiza compra exitosa de producto aleatorio')
    await allure.severity('critical')
    await allure.owner('Yarileth Oropeza')
    await allure.tag('smoke')
    await allure.tag('regression')
    await allure.description('Verifica el flujo completo de compra en SauceDemo: acceso, login, selección aleatoria, carrito, checkout y confirmación.')
    
    // ===== Test con steps =====
    
    await test.step('Acceder a la tienda SauceDemo', async () => {
        await page.goto('https://www.saucedemo.com')
    })
    
    const login = new LoginPage(page)
    
    await test.step('Iniciar sesión con usuario standard', async () => {
        await login.loginWithCredentials('standard_user', 'secret_sauce')
        await login.checkSuccessfullLogin()
    })
    
    let expectedName: string
    let expectedDescription: string
    let expectedPrice: string
    
    await test.step('Seleccionar producto aleatorio del inventario', async () => {
        const itemsContainer = await page.locator('#inventory_container .inventory_item').all()
        const randomIndex = Math.floor(Math.random() * itemsContainer.length)
        const randomItem = itemsContainer[randomIndex]
        
        expectedDescription = await randomItem.locator('.inventory_item_desc').innerText()
        expectedName = await randomItem.locator('.inventory_item_name').innerText()
        expectedPrice = await randomItem.locator('.inventory_item_price').innerText()
        
        console.log(`Producto seleccionado: ${expectedName} | ${expectedPrice}`)
        
        await randomItem.getByRole('button', { name: 'Add to cart' }).click()
    })
    
    await test.step('Ir al carrito de compras', async () => {
        await page.locator('a.shopping_cart_link').click()
        await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible()
    })
    
    await test.step('Validar que el producto en carrito coincide con el seleccionado', async () => {
        const cartItem = page.locator('.cart_item').first()
        const actualName = await cartItem.locator('.inventory_item_name').innerText()
        const actualDescription = await cartItem.locator('.inventory_item_desc').innerText()
        const actualPrice = await cartItem.locator('.inventory_item_price').innerText()
        
        expect(actualName).toEqual(expectedName)
        expect(actualDescription).toEqual(expectedDescription)
        expect(actualPrice).toEqual(expectedPrice)
    })
    
    await test.step('Completar formulario de checkout', async () => {
        await page.getByRole('button', { name: 'Checkout' }).click()
        await page.getByRole('textbox', { name: 'First Name' }).fill('Yarileth')
        await page.getByRole('textbox', { name: 'Last Name' }).fill('Oropeza')
        await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('10009')
        await page.getByRole('button', { name: 'Continue' }).click()
    })
    
    await test.step('Finalizar y validar compra exitosa', async () => {
        await page.getByRole('button', { name: 'Finish' }).click()
        await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible()
    })
})