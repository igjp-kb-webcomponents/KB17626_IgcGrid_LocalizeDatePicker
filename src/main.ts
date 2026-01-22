import "./style.css";
import "igniteui-webcomponents/themes/light/bootstrap.css";
import "@infragistics/igniteui-webcomponents-grids/grids/themes/light/bootstrap.css";
import "@infragistics/igniteui-webcomponents-grids/grids/combined.js";

import { IgcGridComponent } from "@infragistics/igniteui-webcomponents-grids/grids";
import * as locales from "./locale.ja.ts";
import { registerLocaleData } from "./locale.ts";

const sampleData = [
  { id: 1, name: "John", country: "USA", age: 37, hireDate: new Date(2015, 1, 15) },
  { id: 2, name: "Alice", country: "India", age: 32, hireDate: new Date(2016, 3, 22) },
  { id: 3, name: "Bob", country: "Korea", age: 25, hireDate: new Date(2018, 7, 10) },
  { id: 4, name: "Doe", country: "Japan", age: 20, hireDate: new Date(2019, 11, 5) },
];

const grid = document.querySelector("#grid1") as IgcGridComponent;
grid.data = sampleData;

registerLocaleData(locales.ja);
