import axios from "axios";
import React, { Component } from "react";
import { NavLink } from "react-router-dom";
import Global from "../Global";

export default class Menu extends Component {
    state = {
        series: [],
    };

    cargarSeries = () => {
        let request = "api/series";
        axios.get(Global.url + request).then(response => {
            this.setState({
                series: response.data,
            });
        });
    };

    componentDidMount = () => {
        this.cargarSeries();
    };

    render() {
        return (
            <div>
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                    <div className="container-fluid">
                        <p className="navbar-brand">Menu</p>
                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarNavDropdown"
                            aria-controls="navbarNavDropdown"
                            aria-expanded="false"
                            aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarNavDropdown">
                            <ul className="navbar-nav">
                                <li className="nav-item">
                                    <NavLink className="nav-link active" aria-current="page" to="/">
                                        Home
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/create">
                                        Nuevo Personaje
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/update">
                                        Modificar Personaje
                                    </NavLink>
                                </li>
                                <li className="nav-item dropdown">
                                    <NavLink className="nav-link dropdown-toggle" to="/" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Series
                                    </NavLink>
                                    <ul className="dropdown-menu">
                                        {this.state.series &&
                                            this.state.series.map((serie, index) => {
                                                return (
                                                    <li key={index}>
                                                        <NavLink className="dropdown-item" to={"/serie/" + serie.idSerie}>
                                                            {serie.nombre}
                                                        </NavLink>
                                                    </li>
                                                );
                                            })
                                        }
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
        );
    }
}
