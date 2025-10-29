import React, { Component } from "react";
import axios from "axios";
import Global from "../Global";
import { NavLink } from "react-router-dom";

export default class Serie extends Component {
    state = {
        serie: null,
    };
    cargarSerie = () => {
        let request = "api/series/" + this.props.id;
        axios.get(Global.url + request).then(response => {
            this.setState({
                serie: response.data,
            });
        });
    };

    componentDidMount = () => {
        this.cargarSerie();
    };

    componentDidUpdate = oldProps => {
        if (oldProps.id !== this.props.id) {
            this.cargarSerie();
        }
    };

    render() {
        return (
            <div>
                {this.state.serie !== null && (
                    <div>
                        <img style={{width:"300px"}} src={this.state.serie.imagen} alt="imagen serie" />
                        <h3>{this.state.serie.nombre}</h3>
                        <p>{this.state.serie.puntuacion}</p>
                        <NavLink className="btn btn-info" to={"/personajes/"+this.state.serie.idSerie}>Personajes</NavLink>
                    </div>
                )}
            </div>
        );
    }
}
