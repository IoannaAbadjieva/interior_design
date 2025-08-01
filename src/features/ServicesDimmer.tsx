import { Component } from 'react';
import { Dimmer, Header, Icon, Segment, Grid, GridRow, GridColumn, Image, Container } from 'semantic-ui-react';


export default class ServicesDimmer extends Component {
    state = { active: false }

    handleOpen = () => this.setState({ active: true })
    handleClose = () => this.setState({ active: false })

    render() {
        const { active } = this.state

        return (
            < >
                <Icon
                    name='bars'
                    onClick={this.handleOpen}
                />

                <Dimmer active={active} onClickOutside={this.handleClose} page>
                    <Header as='h3' inverted>
                        Explore our latest interior design projects and get inspired!
                    </Header>
                    <Segment inverted className='masthead' style={{ padding: '2em 4em' }}>
                        <Grid divided textAlign="justified">
                            <GridRow stretched style={{ marginBottom: '2em' }}>
                                <GridColumn width={2}>
                                    <Image src='/minimalconcept.jpg' alt='3D Rendering Interior Design Minimal Concept' />
                                </GridColumn>
                                <GridColumn width={2}>
                                    <Image src='/pastel.jpg' alt='Colorful Pastel Minimal Interior Design' />
                                </GridColumn>
                                <GridColumn width={2}>
                                    <Image src='/cozy.jpg' alt='Modern Cozy Living Room Interior Design' />
                                </GridColumn>
                                <GridColumn width={2}>
                                    <Container style={{ display: 'flex', flexDirection: 'column', gap: '4em' }}>
                                        <Image src='/decoration.jpg' alt='3D House Decoration' />
                                        <Image src='/minimalist.jpg' alt='Minimalist Empty Room Business Building' />
                                    </Container>
                                </GridColumn>
                                 <GridColumn width={2}>
                                    <Image src='/elegant.jpg' alt='Elegant Rendering Interior Design' />
                                </GridColumn>
                                <GridColumn width={2}>
                                    <Container style={{ display: 'flex', flexDirection: 'column', gap: '2em' }}>
                                        <Image src='/photoframe.jpg' alt='Interior Design with Photoframe Table' />
                                        <Image src='/project.jpg' alt='Side View Man Working on Project' />
                                    </Container>
                                </GridColumn>

                                <GridColumn width={2}>
                                    <Container style={{ display: 'flex', flexDirection: 'column', gap: '2em' }}>
                                        <Image src='/boards.jpg' alt='Top View Boards MDF Material' />
                                        <Image src='/minimalist.jpg' alt='Minimalist Empty Room Business Building' />
                                    </Container>
                                </GridColumn>
                                <GridColumn width={2}>
                                    <Image src='/pastel.jpg' alt='Colorful Pastel Minimal Interior Design' />
                                </GridColumn>

                            </GridRow>
                            <GridRow stretched style={{ marginBottom: '2em' }}>
                                <GridColumn width={2}>
                                    <Image src='/elegant.jpg' alt='Elegant Rendering Interior Design' />
                                </GridColumn>
                                <GridColumn width={2}>
                                    <Container style={{ display: 'flex', flexDirection: 'column', gap: '2em' }}>
                                        <Image src='/photoframe.jpg' alt='Interior Design with Photoframe Table' />
                                        <Image src='/project.jpg' alt='Side View Man Working on Project' />
                                    </Container>
                                </GridColumn>

                                <GridColumn width={2}>
                                    <Container style={{ display: 'flex', flexDirection: 'column', gap: '2em' }}>
                                        <Image src='/boards.jpg' alt='Top View Boards MDF Material' />
                                        <Image src='/minimalist.jpg' alt='Minimalist Empty Room Business Building' />
                                    </Container>
                                </GridColumn>
                                <GridColumn width={2}>
                                    <Image src='/pastel.jpg' alt='Colorful Pastel Minimal Interior Design' />
                                </GridColumn>
                                 <GridColumn width={2}>
                                    <Image src='/minimalconcept.jpg' alt='3D Rendering Interior Design Minimal Concept' />
                                </GridColumn>
                                <GridColumn width={2}>
                                    <Container style={{ display: 'flex', flexDirection: 'column', gap: '4em' }}>
                                        <Image src='/decoration.jpg' alt='3D House Decoration' />
                                        <Image src='/minimalist.jpg' alt='Minimalist Empty Room Business Building' />
                                    </Container>
                                </GridColumn>
                                <GridColumn width={2}>
                                    <Image src='/pastel.jpg' alt='Colorful Pastel Minimal Interior Design' />
                                </GridColumn>
                                <GridColumn width={2}>
                                    <Image src='/cozy.jpg' alt='Modern Cozy Living Room Interior Design' />
                                </GridColumn>
                            </GridRow>
                        </Grid>
                    </Segment>
                </Dimmer>
            </>
        )
    }
}