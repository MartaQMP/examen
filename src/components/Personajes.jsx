import React, { Component } from "react";
import axios from "axios";
import Global from "../Global";
import { NavLink } from "react-router-dom";

export default class Personajes extends Component {
    state = {
        personajes: []
    }
    cargarPersonajes = () => {
        let request = "api/series/personajesserie/" + this.props.id;
        axios.get(Global.url + request).then(response => {
            this.setState({
                personajes: response.data,
            });
        });
    };

    componentDidMount = ()=>{
        this.cargarPersonajes()
    }

    componentDidUpdate = (oldProps) => {
        if(oldProps.id !== this.props.id){
            this.cargarPersonajes()
        }
    }

    render() {
        return (
            <div>
                <h1 style={{textAlign:"center"}}>Personajes de {this.props.id}</h1>
                <NavLink style={{margin:"auto", display:"block", width:"40%"}} to={"/serie/"+this.props.id} className="btn btn-danger">Volver a serie</NavLink>
                <hr/>
                <table style={{ width: "80%", margin: "auto", textAlign: "center" }} className="table table-info">
                    <thead>
                        <tr>
                            <th>Personaje</th>
                            <th>Imagen</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.state.personajes &&
                            this.state.personajes.map((personaje, index) => {
                                return (
                                    <tr key={index}>
                                        <td>{personaje.nombre}</td>
                                        <td>
                                            <img alt="imagen personaje" style={{ width: "50px" }} src={personaje.imagen} />
                                        </td>
                                    </tr>
                                );
                            })}
                    </tbody>
                </table>
            </div>
        );
    }
}
