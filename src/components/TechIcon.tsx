import type { IconType } from "react-icons";
import {
  SiAndroidstudio,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiJavascript,
  SiNodedotjs,
  SiNumpy,
  SiOllama,
  SiPostman,
  SiPython,
  SiPytorch,
  SiReact,
  SiReactrouter,
  SiRedux,
  SiStreamlit,
  SiTypescript,
} from "react-icons/si";
import { TbBrandReactNative, TbBrandVscode, TbHandFinger } from "react-icons/tb";
import {
  LuBoxes,
  LuBrain,
  LuCpu,
  LuFileText,
  LuFlame,
  LuLayers,
  LuMessageSquareText,
  LuMic,
  LuNetwork,
  LuRoute,
  LuScanSearch,
  LuScissors,
  LuSigma,
  LuWaves,
  LuWorkflow,
} from "react-icons/lu";

type TechIconSpec = {
  Icon: IconType;
  color: string;
};

const LUMEN = "#9B8CFF";
const EMBER = "#E6B980";
const BONE = "#EAE6DE";

// Brand icons use official colours (lightened where the brand colour would be
// too dark to read on the ink background). Concepts without an official logo
// get a matching line icon in the site's accent colours.
const techIcons: Record<string, TechIconSpec> = {
  // Generative AI
  "RAG Pipelines": { Icon: LuWorkflow, color: LUMEN },
  LLMs: { Icon: LuBrain, color: LUMEN },
  "Gemini API": { Icon: SiGooglegemini, color: "#7C9CFF" },
  Embeddings: { Icon: LuLayers, color: LUMEN },
  "Semantic Search": { Icon: LuScanSearch, color: LUMEN },
  "Cosine Similarity": { Icon: LuSigma, color: LUMEN },
  "Document Chunking": { Icon: LuScissors, color: EMBER },
  "Prompt Engineering": { Icon: LuMessageSquareText, color: LUMEN },
  "Speech-to-Text": { Icon: LuMic, color: EMBER },

  // Languages
  Python: { Icon: SiPython, color: "#4B9FE1" },
  "JavaScript (ES6+)": { Icon: SiJavascript, color: "#F7DF1E" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  TypeScript: { Icon: SiTypescript, color: "#4C9BE8" },

  // AI/ML & Libraries
  NumPy: { Icon: SiNumpy, color: "#4DABCF" },
  "PyTorch (ResNet18)": { Icon: SiPytorch, color: "#EE4C2C" },
  PyTorch: { Icon: SiPytorch, color: "#EE4C2C" },
  ResNet18: { Icon: LuCpu, color: LUMEN },
  "Grad-CAM": { Icon: LuFlame, color: EMBER },
  pypdf: { Icon: LuFileText, color: EMBER },
  Streamlit: { Icon: SiStreamlit, color: "#FF4B4B" },
  Flask: { Icon: SiFlask, color: BONE },
  FastAPI: { Icon: SiFastapi, color: "#12B5A5" },

  // Frontend & Mobile
  "React.js": { Icon: SiReact, color: "#61DAFB" },
  React: { Icon: SiReact, color: "#61DAFB" },
  "React Native": { Icon: TbBrandReactNative, color: "#61DAFB" },
  Expo: { Icon: SiExpo, color: BONE },
  "Expo Router": { Icon: SiExpo, color: BONE },
  "Redux Toolkit": { Icon: SiRedux, color: LUMEN },
  "Redux Persist": { Icon: SiRedux, color: LUMEN },
  "Context API": { Icon: LuBoxes, color: LUMEN },
  "React Router": { Icon: SiReactrouter, color: "#E06164" },
  "React Navigation": { Icon: LuRoute, color: LUMEN },
  Reanimated: { Icon: LuWaves, color: "#61DAFB" },
  "Gesture Handler": { Icon: TbHandFinger, color: "#61DAFB" },

  // Backend & Auth
  "Node.js": { Icon: SiNodedotjs, color: "#6CC24A" },
  "Express.js": { Icon: SiExpress, color: BONE },
  "REST APIs": { Icon: LuNetwork, color: LUMEN },
  "Firebase Authentication": { Icon: SiFirebase, color: "#FFCA28" },
  Firebase: { Icon: SiFirebase, color: "#FFCA28" },

  // Tools
  Git: { Icon: SiGit, color: "#F05032" },
  GitHub: { Icon: SiGithub, color: BONE },
  "VS Code": { Icon: TbBrandVscode, color: "#2AA3F0" },
  Postman: { Icon: SiPostman, color: "#FF6C37" },
  Ollama: { Icon: SiOllama, color: BONE },
  "Android Studio": { Icon: SiAndroidstudio, color: "#3DDC84" },
};

export function TechIcon({
  name,
  className = "h-[1.15rem] w-[1.15rem]",
}: {
  name: string;
  className?: string;
}) {
  const { Icon, color } = techIcons[name] ?? {
    Icon: LuBoxes,
    color: "#8A90A0",
  };

  return (
    <Icon
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      style={{ color }}
    />
  );
}
