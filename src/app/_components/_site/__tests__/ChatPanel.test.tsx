import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ChatPanel from "../ChatPanel";

jest.mock("next/dynamic", () => () => {
  const Plain = ({ children }: { children: string }) => <>{children}</>;
  return Plain;
});

const reply = (body: unknown, ok = true) =>
  Promise.resolve({ ok, json: () => Promise.resolve(body) });

describe("ChatPanel", () => {
  const fetchMock = jest.fn();

  beforeEach(() => {
    sessionStorage.clear();
    fetchMock.mockReset();
    global.fetch = fetchMock;
  });

  async function openPanel() {
    fireEvent.click(await screen.findByRole("button", { name: /ask about/i }));
  }

  it("stays hidden without a backend", async () => {
    fetchMock.mockReturnValue(reply({ available: false }));
    const { container } = render(<ChatPanel />);
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(container).toBeEmptyDOMElement();
  });

  it("asks a suggested question and keeps the thread", async () => {
    fetchMock
      .mockReturnValueOnce(reply({ available: true }))
      .mockReturnValueOnce(reply({ reply: "A dashboard." }));
    render(<ChatPanel />);
    await openPanel();
    expect(screen.getByLabelText("Your question")).toHaveFocus();
    fireEvent.click(screen.getByRole("button", { name: "What's Vigil?" }));
    expect(await screen.findByText("A dashboard.")).toBeInTheDocument();
    expect(sessionStorage.getItem("chat-panel")).toContain("A dashboard.");
  });

  it("shows the resting message and closes on Escape", async () => {
    fetchMock
      .mockReturnValueOnce(reply({ available: true }))
      .mockReturnValueOnce(reply({ error: "resting" }, false));
    render(<ChatPanel />);
    await openPanel();
    fireEvent.click(screen.getByRole("button", { name: "What's Vigil?" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/tomorrow/);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
