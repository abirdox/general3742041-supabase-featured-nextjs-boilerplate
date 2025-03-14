'use client'

import React from "react"

import { Container, Header, Content, Form, Button, Navbar, Panel, Input, Stack, VStack, Divider, InputGroup } from 'rsuite';
import { FaHourglassHalf } from 'react-icons/fa';
import { FiLogIn } from "react-icons/fi"
import { BsFillSendFill } from "react-icons/bs"
import { supabase } from "@/utils/config";


// const SendOTP = React.forwardRef((props, ref: any) => {
//     const [send, setSend] = React.useState(false);
//     const handleChange = () => {
//         setSend(!send);
//     };
//     return (

//     );
// });

interface ForgetPasswordFeatureProps {

}

export default function ForgetPasswordFeature(props: ForgetPasswordFeatureProps) {

    const [send, setSend] = React.useState(false);
    const [email, setEmail] = React.useState<any>('');
    const handleChange = () => {
        setSend(!send);
    };

    const forgetPassword = () => {
        console.log(email)
    }

    const submit = async () => {
        console.log("Submitted")
        const { data, error } = await supabase.auth.updateUser({
            password: 'aadmin',
          })
        console.log(data, error)

    }

    return (
        <>
            <Container>
                <Header>
                    <Navbar appearance="inverse">
                        <Navbar.Brand href="\">About Me</Navbar.Brand>
                    </Navbar>
                </Header>
                <Content>
                    <Stack alignItems="center" justifyContent="center" style={{ height: '100%', marginTop: "20px" }}>
                        <Panel header="Forget Password" bordered style={{ width: 400 }}>
                            <Form fluid>
                                <Form.Group>
                                    <Form.ControlLabel>Email address</Form.ControlLabel>
                                    {/* <Form.Control name="email" accepter={SendOTP} /> */}
                                    <InputGroup inside>
                                        <Input type='text' value={email} onChange={(v) => setEmail(v)} />
                                        <InputGroup.Button onClick={handleChange}>
                                            {send ? <FaHourglassHalf /> : <BsFillSendFill onClick={forgetPassword} />}
                                        </InputGroup.Button>
                                    </InputGroup>
                                    <Form.HelpText>1m 32s</Form.HelpText>
                                </Form.Group>
                                <Form.Group>
                                    <Form.ControlLabel>OTP</Form.ControlLabel>
                                    <Form.Control name="otp" />
                                </Form.Group>

                                <VStack spacing={10}>
                                    <Button appearance="primary" block onClick={async ()=> await submit()}>
                                        Submit
                                    </Button>
                                    <a href="/signup">Create new account?</a>
                                </VStack>
                            </Form>

                            <Divider>OR</Divider>

                            <Button endIcon={<FiLogIn />} block href="/signin">
                                SignIn
                            </Button>
                        </Panel>
                    </Stack>
                </Content>
            </Container>
        </>
    )
}