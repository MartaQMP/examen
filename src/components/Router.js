import React, { Component } from "react";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import Menu from "./Menu.jsx";
import Home from "./Home.jsx";
import CrearPersonaje from "./CrearPersonaje.jsx";
import ModificarPersonaje from "./ModificarPersonaje.jsx";
import Serie from "./Serie.jsx";
import Personajes from "./Personajes.jsx";

export default class Router extends Component {
    render() {
        function SerieElement() {
            let { id } = useParams();
            return <Serie id={id} />;
        }
        function PersonajeElement() {
            let { id } = useParams();
            return <Personajes id={id} />;
        }

        return (
            <BrowserRouter>
                <Menu />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/create" element={<CrearPersonaje />} />
                    <Route path="/update" element={<ModificarPersonaje />} />
                    <Route path="/serie/:id" element={<SerieElement />} />
                    <Route path="/personajes/:id" element={<PersonajeElement />} />
                </Routes>
            </BrowserRouter>
        );
    }
}
