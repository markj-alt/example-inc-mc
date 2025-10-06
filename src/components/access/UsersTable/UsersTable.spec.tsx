import { render, screen, waitFor, within } from "test/utils";
import UsersTable from "./UsersTable";
import userEvent from "@testing-library/user-event";
import nock from "nock";
import { API_ROOT } from "api";

const users = [
  {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    address: {
      street: "Kulas Light",
      suite: "Apt. 556",
      city: "Gwenborough",
      zipcode: "92998-3874",
      geo: {
        lat: "-37.3159",
        lng: "81.1496",
      },
    },
    phone: "1-770-736-8031 x56442",
    website: "hildegard.org",
    company: {
      name: "Romaguera-Crona",
      catchPhrase: "Multi-layered client-server neural-net",
      bs: "harness real-time e-markets",
    },
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "Shanna@melissa.tv",
    address: {
      street: "Victor Plains",
      suite: "Suite 879",
      city: "Wisokyburgh",
      zipcode: "90566-7771",
      geo: {
        lat: "-43.9509",
        lng: "-34.4618",
      },
    },
    phone: "010-692-6593 x09125",
    website: "anastasia.net",
    company: {
      name: "Deckow-Crist",
      catchPhrase: "Proactive didactic contingency",
      bs: "synergize scalable supply-chains",
    },
  },
];

describe("UsersTable", () => {
  it("should display in a loading state when users prop is undefined", async () => {
    await render(<UsersTable />);
    expect(screen.getAllByRole("progressbar").length).toBeGreaterThan(0);
  });
  it("should display data when users prop is defined", async () => {
    await render(<UsersTable users={users} />);
    expect(
      screen.getByRole("link", { name: "Leanne Graham" }),
    ).toBeInTheDocument();
  });
  it("should display a confirm dialog when delete is clicked", async () => {
    await render(<UsersTable users={users} />);
    const deleteBtns = await screen.findAllByRole("button", {
      name: /delete user/i,
    });
    await userEvent.click(deleteBtns[0]); // Click delete button
    await screen.findByRole("dialog"); // Wait for dialog
    const dialog = screen.getByRole("dialog");

    const confirmBtn = within(dialog).getByRole("button", {
      name: /delete user/i,
    });
    expect(confirmBtn).toBeInTheDocument();
  });
  it("should trigger a DELETE API call when delete is confirmed", async () => {
    const scope = nock(API_ROOT).delete("/users/1").reply(200);
    await render(<UsersTable users={users} />);
    const deleteBtns = await screen.findAllByRole("button", {
      name: /delete user/i,
    });
    await userEvent.click(deleteBtns[0]);
    await screen.findByRole("dialog");
    const dialog = screen.getByRole("dialog");

    const confirmBtn = within(dialog).getByRole("button", {
      name: /delete user/i,
    });
    await userEvent.click(confirmBtn); // Click confirm delete button
    await waitFor(() => new Promise((res) => setTimeout(res, 100)));
    scope.done(); // Nock will fail the test if DELETE /users/1 hasn't been called
  });
});
