
import { useState } from 'react';
import {
    FormGroup,
    FormField,
    Form,
    Input,
    TextArea,
    Button,
    Message,

} from 'semantic-ui-react'

function ContactForm() {
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);

    function handleSubmit(event: React.MouseEvent<HTMLButtonElement>): void {
        event.preventDefault();
        const formInputs = document.querySelectorAll('input, textarea') as NodeListOf<HTMLInputElement | HTMLTextAreaElement>;

        formInputs.forEach(element => {
            if (element.value === '') {
                setError(true); // Check if any input is empty
                return;
            }
        });

        formInputs.forEach(element => {
            element.value = ''; // Clear the input field after submission
        });
        //setSuccess(true);
        
    }

    return (
        <Form size='mini' style={{ background: 'transparent' }}>
            {success && (
                <Message onDismiss={() => setSuccess(false)} positive>
                    Your message has been submitted successfully!
                </Message>
            )}
            {error && (
                <Message onDismiss={() => setError(false)} negative>
                    There was an error submitting your message.
                </Message>
            )}

            <FormGroup widths='equal'>
                <FormField
                    id='form-input-control-first-name'
                    control={Input}
                    placeholder='First name'
                />
                <FormField
                    id='form-input-control-last-name'
                    control={Input}
                    placeholder='Last name'
                />

            </FormGroup>
            <FormField
                id='form-textarea-control-message'
                control={TextArea}

                placeholder='Message'
            />
            <FormField
                id='form-input-control-error-email'
                control={Input}
                placeholder='joe@schmoe.com'

            />
            <FormField
                id='form-button-control-public'
                control={Button}
                content='Confirm'
                onClick={handleSubmit}
             
            />
        </Form>

    );
}

export default ContactForm;