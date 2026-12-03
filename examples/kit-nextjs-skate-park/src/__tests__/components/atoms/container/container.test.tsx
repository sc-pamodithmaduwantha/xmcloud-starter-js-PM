import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import { Container } from "../../../../components/atoms/container/container";

const getColumnCss = () => document.querySelector("style")?.textContent ?? "";

describe("Container atom column sizing", () => {
  it("repeats explicit column widths on every wrapped row", () => {
    render(
      <Container breakpoints={[{ columns: ["30%", "70%"], gap: "0" }]}>
        <div>one</div>
        <div>two</div>
        <div>three</div>
        <div>four</div>
      </Container>,
    );

    const css = getColumnCss();

    expect(css).toContain("nth-child(2n+1 of :not(code.scpm))");
    expect(css).toContain("nth-child(2n+2 of :not(code.scpm))");
    expect(css).toContain("flex: 0 0 30%");
    expect(css).toContain("flex: 0 0 70%");
    expect(css).not.toContain("nth-child(1 of");
    expect(css).not.toContain("nth-child(2 of");
  });

  it("repeats a three-column width pattern", () => {
    render(
      <Container breakpoints={[{ columns: ["25%", "50%", "25%"] }]}>
        <div>one</div>
        <div>two</div>
        <div>three</div>
      </Container>,
    );

    const css = getColumnCss();

    expect(css).toContain("nth-child(3n+1 of :not(code.scpm))");
    expect(css).toContain("nth-child(3n+2 of :not(code.scpm))");
    expect(css).toContain("nth-child(3n+3 of :not(code.scpm))");
  });

  it("applies an equal column count to every child", () => {
    render(
      <Container breakpoints={[{ columns: 2 }]}>
        <div>one</div>
        <div>two</div>
      </Container>,
    );

    expect(getColumnCss()).toMatch(/> \* \{ flex: 0 0 calc\(100% \/ 2\)/);
  });
});
