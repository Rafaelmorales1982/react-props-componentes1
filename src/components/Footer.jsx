import React from 'react';
const anoAtual = new Date().getFullYear();

function Footer() {
    return (

        <footer>
            <p>&copy; {anoAtual} Rafael Morales - Todos os direitos reservados</p>
        </footer>
    )
}

export default Footer;