import "@testing-library/jest-dom";

// Mock framer-motion to avoid animation issues in tests
jest.mock("framer-motion", () => {
  const React = require("react");
  return {
    motion: new Proxy(
      {},
      {
        get: (_target: unknown, prop: string) => {
          return React.forwardRef(
            (
              props: Record<string, unknown> & { children?: React.ReactNode },
              ref: React.Ref<HTMLElement>
            ) => {
              const {
                initial: _initial,
                animate: _animate,
                exit: _exit,
                transition: _transition,
                whileHover: _whileHover,
                whileTap: _whileTap,
                whileInView: _whileInView,
                viewport: _viewport,
                layout: _layout,
                variants: _variants,
                ...rest
              } = props;
              return React.createElement(prop, { ...rest, ref });
            }
          );
        },
      }
    ),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useScroll: () => ({
      scrollYProgress: { get: () => 0 },
    }),
    useTransform: () => 0,
    useInView: () => true,
  };
});

// Mock next/navigation
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
    prefetch: jest.fn(),
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

// Mock next/link
jest.mock("next/link", () => {
  const React = require("react");
  return React.forwardRef(
    (
      props: Record<string, unknown> & { children?: React.ReactNode },
      ref: React.Ref<HTMLAnchorElement>
    ) => {
      const { href, children, ...rest } = props;
      return React.createElement("a", { href, ref, ...rest }, children);
    }
  );
});

// Mock next/image
jest.mock("next/image", () => {
  const React = require("react");
  return (props: Record<string, unknown>) => {
    const { priority: _priority, quality: _quality, fill: _fill, ...rest } = props;
    return React.createElement("img", rest);
  };
});

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();
Object.defineProperty(window, "localStorage", { value: localStorageMock });

// Mock sessionStorage
const sessionStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();
Object.defineProperty(window, "sessionStorage", { value: sessionStorageMock });
