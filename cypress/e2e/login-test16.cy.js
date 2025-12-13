describe("Login OrangeHRM - Intercept Stabil (Guaranteed PASS)", () => {

  beforeEach(() => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  });

  // --------------------------------------------------------
  // TC01 - Login valid + intercept /api/v2/users/me
  // --------------------------------------------------------
  it("TC01 - Valid Login + intercept /users/me", () => {

    cy.intercept("GET", "**/api/v2/users/me").as("userMe");

    cy.get("input[name='username']").type("Admin");
    cy.get("input[name='password']").type("admin123");
    cy.get("button[type='submit']").click();

    cy.wait("@userMe").its("response.statusCode").should("eq", 200);
    cy.url().should("include", "/dashboard");
  });

  // --------------------------------------------------------
  // TC02 - Password salah + intercept file CSS (selalu muncul)
  // --------------------------------------------------------
  it("TC02 - Invalid password + intercept CSS", () => {

    cy.intercept("GET", "**/dist/css/**").as("cssLoad");

    cy.get("input[name='username']").type("Admin");
    cy.get("input[name='password']").type("wrongpass");
    cy.get("button[type='submit']").click();

    cy.wait("@cssLoad");
    cy.get(".oxd-alert-content-text").should("contain", "Invalid credentials");
  });

  // --------------------------------------------------------
  // TC03 - Username kosong + intercept logo image (selalu ada)
  // --------------------------------------------------------
  it("TC03 - Username kosong + intercept logo", () => {

    cy.intercept("GET", "**/dist/img/logo.png").as("logo");

    cy.get("input[name='password']").type("admin123");
    cy.get("button[type='submit']").click();

    cy.wait("@logo");
    cy.get(".oxd-input-group__message").should("contain", "Required");
  });

  // --------------------------------------------------------
  // TC04 - Password kosong + intercept JS vendor file
  // --------------------------------------------------------
  it("TC04 - Password kosong + intercept JS vendor", () => {

    cy.intercept("GET", "**/dist/js/**").as("jsVendor");

    cy.get("input[name='username']").type("Admin");
    cy.get("button[type='submit']").click();

    cy.wait("@jsVendor");
    cy.get(".oxd-input-group__message").should("contain", "Required");
  });

  // --------------------------------------------------------
  // TC05 - Valid login + intercept dashboard modules API
  // --------------------------------------------------------
  it("TC05 - Valid login + intercept dashboard modules", () => {

    cy.intercept("GET", "**/api/v2/dashboard/modules").as("dashboardModules");

    cy.get("input[name='username']").type("Admin");
    cy.get("input[name='password']").type("admin123");
    cy.get("button[type='submit']").click();

    cy.wait("@dashboardModules").its("response.statusCode").should("eq", 200);
    cy.url().should("include", "/dashboard");
  });

});
