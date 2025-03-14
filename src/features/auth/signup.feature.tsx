'use client'

import React, { useState } from "react"
import { Container, Header, Content, Form, Button, Navbar, Panel, Input, Stack, VStack, Divider, InputGroup } from 'rsuite';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';
import { FiLogIn } from "react-icons/fi"
import { signUpNewUser } from "@/utils/supabase-apis";
import { validateEmail } from "@/utils/common";
import { toast } from "react-toastify";
import { useRouter } from 'next/navigation'

interface SignUpFeatureProps {
}

export default function SignUpFeature(props: SignUpFeatureProps) {

    const router = useRouter()
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [confirmPassword, setConfirmPassword] = useState<string>('')


    const [visibleP, setVisibleP] = React.useState(false);
    const handleChangeP = () => {
        setVisibleP(!visibleP);
    }

    const [visibleCP, setVisibleCP] = React.useState(false);
    const handleChangeCP = () => {
        setVisibleCP(!visibleCP);
    }

    const signUp = () => {
        const emailValidated = validateEmail(email)
        const matchedPass = password == confirmPassword
        const passLength = password.length == 6

        if (!emailValidated) toast.error("Invalid email!")
        else if (!passLength) toast.error("Password length must be six!")
        else if (!matchedPass) toast.error("Password doesn't match!")
        else {
            signUpNewUser(email, password).then((response) => {
                const { data, error } = response
                console.log("response: ", response)
                if (error) toast.error(error?.message)
                else if (data.session) {
                    toast.success("Account has been created! Please wait for Admin approval.")
                    router.push('/')
                }
                else toast.error("Something went wrong")
            })
        }
    }

    return (
        <Container>
            <Header>
                <Navbar appearance="inverse">
                    <Navbar.Brand href="/">About Me</Navbar.Brand>
                </Navbar>
            </Header>
            <Content>
                <Stack alignItems="center" justifyContent="center" style={{ height: '100%', marginTop: "20px" }}>
                    <Panel header="Sign Up" bordered style={{ width: 400 }}>
                        <Form fluid>
                            <Form.Group>
                                <Form.ControlLabel>Email address</Form.ControlLabel>
                                <Input name="email" type="text" value={email} onChange={v => setEmail(v)} />
                            </Form.Group>
                            <Form.Group>
                                <Form.ControlLabel>Password</Form.ControlLabel>
                                {/* <Form.Control name="password" accepter={Password} value={password} onChange={e => setPassword(e.target?.value)} /> */}

                                <InputGroup inside>
                                    <Input type={visibleP ? 'text' : 'password'} />
                                    <InputGroup.Button onClick={handleChangeP}>
                                        {visibleP ? <FaRegEye /> : <FaRegEyeSlash />}
                                    </InputGroup.Button>
                                </InputGroup>
                            </Form.Group>

                            <Form.Group>
                                <Form.ControlLabel>Confirm Password</Form.ControlLabel>
                                {/* <Form.Control name="confirm-password" accepter={Password} value={confirmPassword} onChange={e => setConfirmPassword(e.target?.value)} /> */}

                                <InputGroup inside>
                                    <Input type={visibleCP ? 'text' : 'password'} />
                                    <InputGroup.Button onClick={handleChangeCP}>
                                        {visibleCP ? <FaRegEye /> : <FaRegEyeSlash />}
                                    </InputGroup.Button>
                                </InputGroup>
                            </Form.Group>

                            <VStack spacing={10}>
                                <Button appearance="primary" block onClick={signUp}>
                                    Sign Up
                                </Button>
                                <a href="/forget-password">Forgot password?</a>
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
    )
}
