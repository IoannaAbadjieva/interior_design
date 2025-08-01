import { Grid, GridRow, Header, Segment, Image, Container, GridColumn } from "semantic-ui-react";
import ServicesDimmer from "./ServicesDimmer";


export default function Services() {
  
  return (
    <Segment className="masthead" inverted style={{ padding: '2em 4em' }}>
      <Grid columns={2} divided textAlign="justified" >
        <GridRow style={{ marginBottom: '2em' }}>
          <GridColumn width={1}>
            <ServicesDimmer  />
          </GridColumn>
          <GridColumn width={15} textAlign='center'>
            <Header inverted as='h2'>Our Services</Header>
          </GridColumn>
        </GridRow>
        <GridRow stretched>
          <GridColumn>
            <Container>
              <Header inverted as='h3'>Interior Design & Space Planning</Header>
              <p>We create personalized design concepts that combine functionality with aesthetics. From layout optimization to material and color selection, we ensure every element works in harmony.</p>
              <Image style={{ maxWidth: '85%', height: 'auto' }} src="/photoframe.jpg" alt="Interior Design" />
            </Container>
            <Container style={{ marginTop: '2em' }}>
              <Header inverted as='h3'>Commercial Design</Header>
              <p>We design inspiring environments for businesses, offices, restaurants, and retail spaces that enhance customer experience, improve workflow, and elevate your brand identity.</p>
              <Image style={{ maxWidth: '85%', height: 'auto' }} src="/minimalist.jpg" alt="Commercial Design" />
            </Container>
          </GridColumn>
          <GridColumn>
            <Container>
              <Header inverted as='h3'>Residential Design</Header>
              <p>Your home should reflect your personality and support your daily life. We design cozy, elegant, and practical spaces — from living rooms and kitchens to bedrooms and bathrooms.</p>
              <Image style={{ maxWidth: '97%', height: 'auto' }} src="/cozy.jpg" alt="Residential Design" />
            </Container>
          </GridColumn>
        </GridRow>
        <GridRow stretched>
          <GridColumn>
            <Container>
              <Header inverted as='h3'>Custom Furniture & Lighting</Header>
              <p>We design and source bespoke furniture and lighting solutions to perfectly match your space and style.</p>
              <Image src="/entryway.jpg" alt="Custom Furniture & Lighting" />
            </Container>
          </GridColumn>
          <GridColumn>
            <Container >
              <Header inverted as='h3'>3D Visualization & Mood Boards</Header>
              <p>See your future space before it’s built. Our detailed 3D renderings and mood boards help you visualize every aspect of the design.</p>
              <Image src="/decoration.jpg" alt="3D Visualization & Mood Boards" />
            </Container>
            <Container style={{ display: 'flex', alignItems: 'justify', gap: '2em' }}>
              <Image style={{ maxWidth: '50%', height: 'auto' }} src="/boards.jpg" alt="board" />
              <Image style={{ maxWidth: '50%', height: 'auto' }} src="/project.jpg" alt="board" />
            </Container>
            <Container style={{ display: 'flex', alignItems: 'justify', gap: '4em', marginTop: '3em' }}>
              <Container>
                <Header inverted as='h3'>Project Coordination and Supervision</Header>
                <p>From concept to completion, we oversee the entire process. We collaborate with trusted contractors, suppliers, and craftsmen to ensure a smooth and stress-free experience.</p>
              </Container>
              <Container>
                <Header inverted as='h3'>Consultations</Header>
                <p>Need design guidance without a full-scale project? We offer hourly consultations to help with color schemes, furniture arrangement, and more.</p>
              </Container>
            </Container>
          </GridColumn>
        </GridRow>
      </Grid>
    </Segment>
  );
}