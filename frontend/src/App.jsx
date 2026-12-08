import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Pagination from "./components/Pagination/Pagination";
import Otp from "./components/Otp/Otp";
import Carousel from "./components/Carousel/Carousel";
import Typeahead from "./components/Typeahead/Typeahead";
import MultiSelect from "./components/multiSelect/MultiSelect";
import Accordion from "./components/accordion/Accordion";
import Products from "./components/fetchData/Products";
import Search from "./components/search/Search";
import Vertualization from "./components/vertualization/Vertualization";
import Navbar from "./components/navbar/Navbar";
import MultiStep from "./components/multistep/MultiStep";
import ProgressBar from "./components/progressbar/ProgressBar";
import FileExplorer from "./components/fileExplorer/FileExplorer";
import data from "./service/fileData.json";
import Tab from "./components/tab/Tab";
import Todo from "./components/todo/Todo";
import Tooltip from "./components/tooltip/Tooltip";
function App() {
  return (
    <>
      <Tooltip/>
    </>
  );
}

export default App;
