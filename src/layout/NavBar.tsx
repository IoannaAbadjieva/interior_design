import { NavLink } from "react-router-dom";
import { Container, Menu, Image } from "semantic-ui-react";

export default function NavBar() {
    return (
        <Menu fixed='top'  inverted>
            <Container>
                <Menu.Item as={NavLink} to='/' header>
                    <Image width='20'  src='/layers.jpg' style={{ marginRight: '0.5em' }} />
                    Interior Design Studio
                </Menu.Item>
                <Menu.Item as={NavLink} to='/about'>About Us</Menu.Item>
                <Menu.Item as={NavLink} to='/services'>Our Services</Menu.Item>
                <Menu.Item as={NavLink} to='/contact'>Contact Us</Menu.Item>
            </Container>
        </Menu>
    );
}
