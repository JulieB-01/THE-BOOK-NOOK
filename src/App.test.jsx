import { describe, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Productpage from "./pages/Productpage";

const mockBooks = [
  {
    id: 1,
    title: "Test Book",
    author: "Test Author",
    price: 100,
    imageUrl: "",
  },
];

describe("Productpage", () => {
  it("renders books", () => {
    render(
      <Productpage
        books={mockBooks}
        search=""
        setSearch={() => {}}
        onDeleteBook={() => {}}
        onEditBook={() => {}}
      />
    );

    expect(screen.getByText("Test Book")).toBeInTheDocument();
  });
});