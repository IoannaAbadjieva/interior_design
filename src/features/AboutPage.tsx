import { Grid, Header, Image, Segment } from "semantic-ui-react";
import Form from "./AskForm";


export default function About() {
  return (
    <Segment className="masthead" inverted  style={{ padding: '2em 4em' }}>
      <Grid columns={2} textAlign='justified' verticalAlign='middle'>
        <Grid.Row>
          <Grid.Column >
            <Header inverted as='h2' >About Us</Header>
            <p>At ID STUDIO, we believe that great design tells a story — your story. Our interior design studio is dedicated to creating timeless, functional, and beautiful spaces that reflect who you are and how you live.</p>
            <p>Founded in 2017, our team combines artistic vision with technical expertise to transform interiors into inspiring environments. From residential homes to commercial spaces, every project we take on is a unique collaboration between client and designer. We listen, we explore, and we deliver results that go beyond expectations.</p>
         </Grid.Column>
          <Grid.Column >
            <Image src="/office.jpg" alt="About Us" style={{ width: '100%', height: 'auto' }} />
          </Grid.Column>
        </Grid.Row>
        <Grid.Row>
          <Grid.Column >
            <Image src="/minimalist.jpg" alt="About Us" style={{ width: '100%', height: 'auto' }} />
          </Grid.Column>
          <Grid.Column >
            <p>With a keen eye for detail, materials, and modern aesthetics, we craft interiors that balance elegance and comfort. Whether it’s a complete renovation, a custom furnishing project, or a concept design, we are here to guide you through every step — from idea to execution.</p>
            <p>Our mission is simple: to design spaces that feel as good as they look.</p>
            <p>Let’s bring your vision to life.</p>
            <Form />
          </Grid.Column>
        </Grid.Row>
      </Grid>
    </Segment>
  );
}
