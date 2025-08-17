/// <reference types="cypress" />
it("test de conx",()=>{
    cy.visit("https://www.saucedemo.com/")
    cy.get("#user-name").type("standard_user")
    cy.get("[data-test=password]").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("eq","https://www.saucedemo.com/invenntory.html")

})
it("test d'echec",()=>{
    cy.visit("https://www.saucedemo.com/")
    cy.get("#user-name").type("stan")
    cy.get("[data-test=password]").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("[data-test=error]").should("be.visible")

})