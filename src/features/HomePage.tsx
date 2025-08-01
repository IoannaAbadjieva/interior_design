import { NavLink } from "react-router-dom";
import { Button, Divider, Grid, GridColumn, GridRow, Header, Segment, Icon, Container } from "semantic-ui-react";

export default function HomePage() {
    return (
        <Segment className="masthead" inverted style={{ minHeight: '100vh', padding: '0.5em 0.5em 0.5em 1.5em' }} >

            <Grid columns={2} height='100vh' stackable textAlign='center' verticalAlign='middle'>
                <Divider vertical></Divider>
                <GridRow   >
                    <GridColumn width={8} className="masthead-image">
                        <Grid columns={3}>
                            <GridRow />
                            <GridRow>
                                <GridColumn>
                                    <Container className="company-logo">
                                        <Header as='h4' inverted>Interior Design</Header>
                                        <p>ID STUDIO</p>
                                    </Container>
                                </GridColumn>
                            </GridRow>
                            <GridRow />
                            <GridRow />
                            <GridRow />
                            <GridRow >
                                <GridColumn />
                                <GridColumn />
                                <GridColumn>

                                    <Container className="home-description">
                                        <Icon name="pause"></Icon>
                                        <p>
                                            Featured projects, walk-throughs, products, news, and more from the
                                            Spring Homes 2024 issue.
                                        </p>
                                    </Container>
                                </GridColumn>
                            </GridRow>
                        </Grid>

                    </GridColumn>

                    <GridColumn width={8}>
                        <Header as='h3' inverted>
                            Welcome to Our Interior Design Studio
                        </Header>
                        <p>Explore our services and see how we can help you create your dream space.</p>
                        <Button as={NavLink} to='/about'  >Get Started</Button>
                    </GridColumn>
                </GridRow>
            </Grid>
        </Segment>
    );
}