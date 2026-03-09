import React, { Component } from 'react'
import { Button, Card } from 'react-bootstrap';

export default class Profil extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Alice Martin",
        bio: "Designer créative passionnée par l'expérience utilisateur et le design moderne.",
        imgSrc:
          "https://www.pose-mag.fr/wp-content/uploads/2026/03/Devenir-ui-interface-designer-competences-cles-et-conseils-pour-reussir-1024x585.jpg",
        profession: "UI/UX Designer",
      },
      duration: 0,
      userName:{
        firstName:"John",
        lastName:"Doe",
    }
    };
  }
 
  componentDidMount() {
    console.log("Component Mounted");
    setInterval(() => {
      this.setState({ duration: this.state.duration + 1 });
    }, 1000);
  }
  ////
  toggleShow = () => {
    this.setState({ $showProfil: !this.state.$showProfil });
};
  render() {
    const { fullName, bio, profession, imgSrc } = this.state.person;
    return (
    <div>
        <Card style={{ width: "18rem", display: "block", margin: "2rem auto" }}>
            <Card.Img
            style={{ height: "15rem", objectFit: "cover" }}
            variant="top"
            src={imgSrc}
        />
        <Card.Body>
            <Card.Title>{fullName}</Card.Title>
            <Card.Text>
            {profession}-{bio}
            </Card.Text>
            <Card.Text>
                {this.state.userName.firstName} {this.state.userName.lastName}
            </Card.Text>
            <b>
            <Card.Title className="text-center ">
                {this.state.duration}sec...
            </Card.Title>
            </b>
            <Button variant="primary">Go somewhere</Button>
        </Card.Body>
        </Card>
    </div>
    );
}
}
