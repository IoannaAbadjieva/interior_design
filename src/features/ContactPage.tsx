import { Container, Grid, Header, Icon, Segment } from "semantic-ui-react";
import FormExampleFieldControlId from "./ContactForm";

export default function Contacts() {
  return (
    <Segment className="masthead" inverted style={{ padding: '2em 4em' }}>
      <Header as='h2'>Contact Us</Header>
      <p>We’d love to hear from you!</p>
      <Grid columns={2} divided textAlign='justified' verticalAlign='middle'>
        <Grid.Row>
          <Grid.Column>
            <p>Whether you’re starting a new interior design project, looking for expert advice, or simply want to learn more about our services — we’re here to help. Let’s turn your vision into a space you’ll love.</p>
            <Header inverted as='h4'>Get in Touch</Header>
            <address><Icon name="map marker"></Icon>Studio address: 123 Design St, Sofia 1000, Bulgaria</address>
            <p><Icon name="phone"></Icon>Phone: +359 2 123 4567</p>
            <p><Icon name="envelope"></Icon>Email: <a href="mailto:info@design.com">info@design.com</a></p>
            <Header inverted as='h4'><Icon name="clock outline"></Icon>Working Hours</Header>
            <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
            <p>Sat:  By appointment</p>
            <p>Sun:  Closed</p>
          </Grid.Column>
          <Grid.Column>
            <Container textAlign="center" style={{ marginTop: '1em' }}>
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d375593.1804175436!2d23.035330187819998!3d42.65453728461801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40aa868332a0a5a3%3A0x300a01269bf4d70!2z0J7QsdC70LDRgdGCINCh0L7RhNC40Y8!5e0!3m2!1sbg!2sbg!4v1753825847313!5m2!1sbg!2sbg"
                width="450"
                height="350"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </Container>
          </Grid.Column>
        </Grid.Row>
        <Grid.Row>
          <Grid.Column>
            <Header inverted as='h4'>Send us a Message</Header>
            <FormExampleFieldControlId />
          </Grid.Column>
          <Grid.Column style={{ paddingLeft: '4em' }}>
            <Header as="h4" inverted>Or feel free to reach out via social media:</Header>
            <Container style={{ marginTop: '1em' }}>
              <a href="https://www.linkedin.com/in/yourprofile" style={{ color: 'white', fontStyle: 'italic' }}>
                LinkedIn <Icon name="linkedin" style={{ marginLeft: '0.5em' }} />
              </a>
            </Container>
            <Container style={{ marginTop: '1em' }}>
              <a href="https://twitter.com/yourprofile" style={{ color: 'white', fontStyle: 'italic' }}>
                Twitter <Icon name="twitter" style={{ marginLeft: '0.5em' }} />
              </a>
            </Container>
            <Container style={{ marginTop: '1em' }}>
              <a href="https://facebook.com/yourprofile" style={{ color: 'white', fontStyle: 'italic' }}>
                Facebook <Icon name="facebook" style={{ marginLeft: '0.5em' }} />
              </a>
            </Container>
            <Container style={{ marginTop: '1em' }}>
              <a href="https://instagram.com/yourprofile" style={{ color: 'white', fontStyle: 'italic' }}>
                Instagram <Icon name="instagram" style={{ marginLeft: '0.5em' }} />
              </a>
            </Container>
            <Container style={{ marginTop: '1em' }}>
              <p>Looking forward to designing something beautiful together!</p>
            </Container>
          </Grid.Column>
        </Grid.Row>
      </Grid>
    </Segment>

  );
}   