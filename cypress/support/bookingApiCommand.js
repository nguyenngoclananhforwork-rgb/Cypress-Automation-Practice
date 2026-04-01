import commonCommand from "./commonCommand";

export default {
  roomCardId: '[class="card h-100 shadow-sm room-card"]',
  bookNowButtonAtHomePage: '[class="btn btn-primary"]',
  headerBar: '[class="navbar-nav ms-auto"]',
  ////Admin
  userNameField: '[id="username"]',
  passwordField: '[id="password"]',
  loginButton: '[id="doLogin"]',
  ///Add Room
  addNewRoomNameField: '[id="roomName"]',
  addNewRoomTypeDropdown: '[id="type"]',
  addNewRoomAccessibleDropdown: '[id="accessible"]',
  addNewRoomPriceField: '[id="roomPrice"]',
  availableServiceCheckBoxOption: '[class="form-check form-check-inline"]',
  createRoomButton: '[id="createRoom"]',
  deleteRoomButtom: '[class="fa fa-remove roomDelete"]',
  roomId: '[data-testid="roomlisting"]',
  //Room Detail
  roomPrice: '[class="fs-2 fw-bold text-primary me-2"]',
  roomType: '[class="fw-bold mb-2"]',
  reversationNowButton: '[id="doReservation"]',
  //Room reservation
  firstNameField: '[name="firstname"]',
  lastNameField: '[name="lastname"]',
  emailField: '[name="email"]',
  phoneField: '[name="phone"]',
  reservaNowButton: '[class="btn btn-primary w-100 mb-3"]',

  bookingRoomFunction(roomType) {
    cy.get(this.roomCardId)
      .contains(roomType)
      .then(($el) => {
        cy.wrap($el)
          .parent()
          .siblings('[class^="card-footer"]')
          .find("a", "Book now")
          .click();
      });
  },

  selectOptionOnHeaderBar(option) {
    cy.get(this.headerBar).contains(option).click();
  },

  loginToAdminPage() {
    cy.get(this.userNameField).type("admin");
    cy.get(this.passwordField).type("password");
    cy.get(this.loginButton).click();
  },

  loginToAdminPageAndVerifyRoomData() {
    const roomAdminApi = commonCommand.getDynamicAliasName("roomAdminApi");
    cy.intercept("GET", "https://automationintesting.online/api/room").as(
      roomAdminApi,
    );
    this.loginToAdminPage();
    cy.wait(`@${roomAdminApi}`).then(({ response }) => {
      expect(response.statusCode).eq(200);
    });
  },

  createRoom(roomName, roomType, roomAccessOption, roomPrice, serviceOption) {
    cy.get(this.addNewRoomNameField).type(roomName);
    cy.get(this.addNewRoomTypeDropdown).select(roomType);
    cy.get(this.addNewRoomAccessibleDropdown).select(roomAccessOption);
    cy.get(this.addNewRoomPriceField).type(roomPrice);
    cy.get(this.availableServiceCheckBoxOption).contains(serviceOption).click();
    cy.get(this.createRoomButton).click();
  },

  createRoomAndVerify(
    roomName,
    roomType,
    roomAccessOption,
    roomPrice,
    serviceOption,
  ) {
    const createRoomApi = commonCommand.getDynamicAliasName("createRoomApi");
    cy.intercept("POST", "https://automationintesting.online/api/room").as(
      createRoomApi,
    );
    this.createRoom(
      roomName,
      roomType,
      roomAccessOption,
      roomPrice,
      serviceOption,
    );
    cy.wait(`@${createRoomApi}`).then(({ response }) => {
      expect(response.statusCode).eq(200);
      // expect(response.body.roomName).eq(roomName)
      // expect(response.body.type).eq(roomType)
      // expect(response.body.accessible).eq(roomAccessOption)
      // expect(response.body.roomPrice).eq(roomPrice)
      // expect(response.body.features[0]).eq(serviceOption)
    });
  },

  selectRoomAndVerify(roomType) {
    const roomDetailApi = commonCommand.getDynamicAliasName("roomDetailApi");
    cy.intercept("GET", "https://automationintesting.online/api/room/*").as(
      roomDetailApi,
    );
    this.bookingRoomFunction(roomType);
    cy.wait(`@${roomDetailApi}`).then(({ response }) => {
      expect(response.statusCode).eq(200);
      cy.get(this.roomPrice).should("include.text", response.body.roomPrice);
      expect(response.body.roomPrice);
      expect(response.body.type);
      cy.get(this.roomType).should("include.text", response.body.type);
    });
  },

  visitAndVerifyApiRooms() {
    const homePageRoomApi =
      commonCommand.getDynamicAliasName("homePageRoomApi");
    cy.visit("https://automationintesting.online/");
    cy.intercept("GET", "https://automationintesting.online/api/room").as(
      homePageRoomApi,
    );
    cy.wait(`@${homePageRoomApi}`).then(({ response }) => {
      expect(response.statusCode).eq(200);
      const roomData = response.body.rooms;
      expect(roomData[0].type).eq("Single");
    });
  },

  deleteRoomAction(roomId) {
    cy.get(this.roomId)
      .find(`${this.deleteRoomButtom}[id="${roomId}"]`)
      .click();
  },

  deleteRoomAction2(roomNumber) {
    cy.get(this.roomId)
      .find(`[id="roomName${roomNumber}"]`)
      .parent()
      .parent()
      .find(this.deleteRoomButtom)
      .click();
  },

  deleteRoom(roomNumber) {
    const deleteRoomApi = commonCommand.getDynamicAliasName("deleteRoomApi");
    cy.intercept("DELETE", "https://automationintesting.online/api/room/*").as(
      deleteRoomApi,
    );
    this.deleteRoomAction2(roomNumber);
    cy.wait(`@${deleteRoomApi}`).then(({ response }) => {
      expect(response.statusCode).eq(200);
    });
  },

  ///Booking Room

  reservationInput(firstName, lastName, email, phone) {
    cy.get(this.firstNameField).clear().type(firstName);
    cy.get(this.lastNameField).clear().type(lastName);
    cy.get(this.emailField).clear().type(email);
    cy.get(this.phoneField).clear().type(phone);
  },

  reservationAction(firstName, lastName, email, phone) {
    this.reservationInput(firstName, lastName, email, phone);
    const reserveRoom = commonCommand.getDynamicAliasName("reserveRoom");
    cy.intercept("POST", "https://automationintesting.online/api/booking").as(
      reserveRoom,
    );
    cy.get(this.reservaNowButton).click();
    cy.wait(`@${reserveRoom}`).then(({ response }) => {
      expect(response.statusCode).eq(201);
      expect(response.body.firstname).eq(firstName);
      expect(response.body.lastname).eq(lastName);
      cy.get('[class="text-center pt-2"]')
        .should("include.text", response.body.bookingdates.checkin)
        .and("include.text", response.body.bookingdates.checkout);
    });
  },

  bookingRoom(roomSelect, firstName, lastName, email, phone) {
    this.selectRoomAndVerify(roomSelect);
    cy.get(this.reversationNowButton).click();
    this.reservationAction(firstName, lastName, email, phone);
  },
};
