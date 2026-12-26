
import "./utils/handlebars_helpers"
import {Router} from "./pages/router";
import {Toolbar} from "./toolbar/toolbar";

require('./app.scss');

Router.goto(window.location.pathname)
new Toolbar(document.getElementById('toolbar-container'))
