/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Scene1 from "./components/Scene1";
import Scene2 from "./components/Scene2";
import SceneComfort from "./components/SceneComfort";
import SceneSmiles from "./components/SceneSmiles";
import Scene3 from "./components/Scene3";
import SceneRapidFail from "./components/SceneRapidFail";
import SceneRealization from "./components/SceneRealization";
import SceneBirthday from "./components/SceneBirthday";

export default function App() {
  return (
    <main className="bg-[#E4E3E0] min-h-screen selection:bg-[#141414] selection:text-[#E4E3E0]">
      <div className="max-w-[500px] mx-auto shadow-2xl min-h-screen bg-[#E4E3E0]">
        <Scene1 />
        <Scene2 />
        <SceneComfort />
        <SceneSmiles />
        <Scene3 />
        <SceneRapidFail />
        <SceneRealization />
        <SceneBirthday />
      </div>
    </main>
  );
}
