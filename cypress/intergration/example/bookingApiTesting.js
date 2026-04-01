import bookingApiCommand from "../../support/bookingApiCommand";
import { faker } from "@faker-js/faker";

describe("Booking page test suite", () => {
  beforeEach(() => {
    cy.clearAllCookies()
    cy.clearAllLocalStorage()
    cy.clearAllSessionStorage()
    bookingApiCommand.visitAndVerifyApiRooms();
  });

  // it("Create room then delete room suceesfully", () => {
  //   const roomNumber = Math.floor(Math.random() * 10000);
  //   bookingApiCommand.selectOptionOnHeaderBar("Admin");
  //   bookingApiCommand.loginToAdminPageAndVerifyRoomData();
  //   bookingApiCommand.createRoomAndVerify(
  //     roomNumber,
  //     "Double",
  //     "false",
  //     343,
  //     "WiFi",
  //   );
  //   bookingApiCommand.deleteRoom(roomNumber);
  // });

  it("Booking room successfully", () => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const email = faker.internet.email();
    const phoneNumber = faker.string.numeric(12);
    bookingApiCommand.bookingRoom(
      "Suite",
      firstName,
      lastName,
      email,
      phoneNumber,
    );
  });
});
