import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { useAuth as useStableAuth } from "@/contexts/auth-context";
import { ProtectedRoute } from "@/components/ProtectedRoute";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
      getSession: vi.fn(async () => ({ data: { session: null } })),
    },
  },
}));

afterEach(cleanup);

describe("shared authentication context", () => {
  it("keeps legacy and direct hook consumers on the same context", async () => {
    function Consumer() {
      const legacy = useAuth();
      const direct = useStableAuth();
      return <div>{legacy === direct && !direct.loading ? "shared signed-out context" : "loading"}</div>;
    }
    const tree = <MemoryRouter><AuthProvider><Consumer /></AuthProvider></MemoryRouter>;
    const view = render(tree);
    expect(await screen.findByText("shared signed-out context")).toBeInTheDocument();
    view.rerender(<MemoryRouter><AuthProvider><Consumer /></AuthProvider></MemoryRouter>);
    expect(screen.getByText("shared signed-out context")).toBeInTheDocument();
  });

  it("redirects a signed-out protected route to login without a context error", async () => {
    render(
      <MemoryRouter initialEntries={["/neuroacesso"]}>
        <AuthProvider>
          <Routes>
            <Route path="/neuroacesso" element={<ProtectedRoute><div>private content</div></ProtectedRoute>} />
            <Route path="/login" element={<div>login screen</div>} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );
    expect(await screen.findByText("login screen")).toBeInTheDocument();
    expect(screen.queryByText("private content")).not.toBeInTheDocument();
  });
});