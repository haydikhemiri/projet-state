import React, { Component } from "react";
import NavBar from "./components/NavBar";
import { Button } from "react-bootstrap";
import Profil from "./components/Profil";


export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showProfil: false,
    };
  }
  toggleShow = () => {
    this.setState({ showProfil: !this.state.showProfil });
  };
  render() {
    return (
      <div>
        <NavBar year={2026} />
        <Button
          className="mx-auto d-block my-3 bg-primary border-1 fs-5 "
          onClick={this.toggleShow}
        >
          {this.state.showProfil ? "Hide" : "Show"}
        </Button>
        {this.state.showProfil && <Profil />}
      </div>
    );
  }
}

