/// <reference types="cypress" />

describe("OrangeHRM - Login Feature", () => {
  const url = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

  const login = (username, password) => {
    cy.get('input[name="username"]').clear().type(username);
    cy.get('input[name="password"]').clear().type(password);
    cy.get('button[type="submit"]').click();
  };

  beforeEach(() => {
    cy.visit(url);
    cy.url().should("include", "auth/login");
  });

  it("TC01 - Login berhasil dengan kredensial valid", () => {
    login("Admin", "admin123");
    cy.url().should("include", "/dashboard/index");
    cy.get("h6").should("contain", "Dashboard");
  });

  it("TC02 - Login gagal dengan username salah", () => {
    login("Admin123", "admin123");
    cy.get(".oxd-alert-content-text")
      .should("be.visible")
      .and("contain", "Invalid credentials");
  });

  it("TC03 - Login gagal dengan password salah", () => {
    login("Admin", "passwordsalah");
    cy.get(".oxd-alert-content-text")
      .should("be.visible")
      .and("contain", "Invalid credentials");
  });

  it("TC04 - Validasi error saat field kosong", () => {
    cy.get('button[type="submit"]').click();
    cy.contains("Required").should("be.visible");
  });

  it("TC05 - Validasi error ketika hanya username diisi", () => {
    cy.get('input[name="username"]').type("Admin");
    cy.get('button[type="submit"]').click();
    cy.contains("Required").should("be.visible");
  });

  it("TC06 - Validasi error ketika hanya password diisi", () => {
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();
    cy.contains("Required").should("be.visible");
  });

  it("TC07 - Validasi UI halaman login tampil lengkap", () => {
    cy.get('input[name="username"]').should("be.visible");
    cy.get('input[name="password"]').should("be.visible");
    cy.get('button[type="submit"]').should("be.visible");
    cy.contains("Forgot your password?").should("be.visible");
  });

  it("TC08 - Placeholder text sesuai", () => {
    cy.get('input[name="username"]').should("have.attr", "placeholder", "Username");
    cy.get('input[name="password"]').should("have.attr", "placeholder", "Password");
  });

  it("TC09 - Redirect halaman lupa password bekerja", () => {
    cy.contains("Forgot your password?").click();
    cy.url().should("include", "requestPasswordResetCode");
    cy.contains("Reset Password").should("be.visible");
  });


});
