
import { Button, Segment, FormInput,  Container, Message } from "semantic-ui-react";

import React, { useState } from "react";

function AskForm() {
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);

    function handleSubmit(event: React.MouseEvent<HTMLButtonElement>): void {
        event.preventDefault();
        const formInputs = document.querySelectorAll('input') as NodeListOf<HTMLInputElement>;
        formInputs.forEach(element => {
            if (element.value === '') {
                setError(true);
                return;
            }
        });
        formInputs.forEach(element => {
            element.value = ''; // Clear the input field after submission
        });
      
    }

    return (
        <Segment style={{ padding: '2em 4em', background: 'transparent' }}>
            {success && (
                <Message  onDismiss={() => setSuccess(false)} positive>
                    Your question has been submitted successfully!
                </Message>
            )}{error && (
                <Message onDismiss={() => setError(false)} negative>
                    There was an error submitting your question.
                </Message>
            )}
            <FormInput required size="small" placeholder='Enter your email' />
            <Container style={{ display: 'flex', marginTop: '1em' }}>
                <FormInput size="small" placeholder='Ask anything...' />
                <Button onClick={handleSubmit} secondary size='mini' type='submit'>Submit</Button>
            </Container>
        </Segment>
    );
}

export default AskForm;



