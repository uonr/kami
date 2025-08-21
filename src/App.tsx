import { useEffect, useRef, useState } from "react";
import { Column } from "./Column";
import { Pane } from "./Pane";

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  const [focus, setFocus] = useState<"header" | "sidebar" | "content">(
    "content"
  );
  const [sidebarPinned, setSidebarPinned] = useState(false);

  const focusHeader = () => {
    setFocus("header");
  };

  const focusSidebar = () => {
    setFocus("sidebar");
  };

  const focusContent = () => {
    setFocus("content");
  };

  useEffect(() => {
    if (focus === "header") {
      mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    } else if (focus === "sidebar") {
      mainRef.current?.scrollTo({ left: 0, behavior: "smooth" });
    } else if (focus === "content") {
      const MAX = 99999999;
      mainRef.current?.scrollTo({ top: MAX, left: MAX, behavior: "smooth" });
    }
  }, [focus]);

  return (
    <main
      ref={mainRef}
      data-sidebar-pinned={sidebarPinned}
      className="bg-zinc-800 text-white
        grid
        grid-rows-[4rem_calc(100dvh-1rem)]
        data-[sidebar-pinned=true]:grid-cols-[min(15rem,90dvw)_1fr]
        data-[sidebar-pinned=false]:grid-cols-[min(15rem,90dvw)_calc(100dvw-0.75rem)]
        w-[100dvw] h-[100dvh]
        overflow-hidden
      "
    >
      <div></div>
      <div
        data-focused={focus === "header"}
        className="text-xl data-[focused=false]:cursor-pointer flex flex-col py-1 pr-1 group"
        onClick={focusHeader}
      >
        <div className="flex-1 font-mono flex items-center justify-center">
          Header
        </div>
        <div
          className={`w-full h-1 rounded ${
            focus === "header" ? "bg-white/85" : "group-hover:bg-white/50"
          }`}
        ></div>
      </div>
      <div
        data-focused={focus === "sidebar"}
        data-sidebar-pinned={sidebarPinned}
        className="px-1 pb-1 flex data-[sidebar-pinned=false]:data-[focused=false]:cursor-pointer group"
        onClick={focusSidebar}
      >
        <div className="text-xl flex-1 font-mono gap-2 flex flex-col items-center justify-center">
          <div>Sidebar</div>
          <div>
            <button
              onClick={() => setSidebarPinned(!sidebarPinned)}
              className="cursor-pointer p-2 bg-white/10 hover:bg-white/20 rounded"
            >
              {sidebarPinned ? "Unpin" : "Pin"}
            </button>
          </div>
        </div>
        <div
          data-sidebar-pinned={sidebarPinned}
          className={`w-1 h-full rounded data-[sidebar-pinned=true]:opacity-0 ${
            focus === "sidebar" ? "bg-white/85" : "group-hover:bg-white/50"
          }`}
        ></div>
      </div>
      <div
        data-focused={focus === "content"}
        onClick={() => {
          focusContent();
        }}
        className="flex flex-row h-full w-full rounded-tl-[4px] text-black bg-zinc-500 gap-2 p-2"
      >
        <Column>
          <div className="bg-white rounded-[2px] p-1 shadow">A</div>
          <div className="bg-white rounded-[2px] p-1 shadow">B</div>
        </Column>

        <Column>
          <Pane>C</Pane>
        </Column>
      </div>
    </main>
  );
}

export default App;
