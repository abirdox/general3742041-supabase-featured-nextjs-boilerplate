'use client'

import React, { useState } from "react"
import { Container, Header, Content, Form, Button, Navbar, Panel, Input, Stack, VStack, Divider, InputGroup } from 'rsuite';
import { FaEdit, FaRegEye, FaRegEyeSlash } from 'react-icons/fa';
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { changeAuthorized, updateSession } from "./redux/slice";
import { useRouter } from "next/navigation";
import { signInWithEmail } from "@/utils/supabase-apis";

interface SignInFeatureProps {

}

export default function SignInFeature(props: SignInFeatureProps) {

    const router = useRouter()
    const dispatch = useDispatch();
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')

    const [visible, setVisible] = React.useState(false);
    const handleChange = () => {
        setVisible(!visible);
    };

    const signIn = () => {
        signInWithEmail(email, password).then((response) => {
            const { data, error } = response
            console.log(response)
            if (error) toast.error(error.message);
            else if (data.session) {
                toast.success("Successfully logged in!");
                dispatch(changeAuthorized(true))
                dispatch(updateSession(data.session as any))
                router.push('/admin', { scroll: false })
            } else {
                toast.warn("Something went wrong!")
            }
        })
    }

    return (
        <>
            <Container>
                <Header>
                    <Navbar appearance="inverse">
                        <Navbar.Brand href="/">About Me</Navbar.Brand>
                    </Navbar>
                </Header>
                <Content>
                    <Stack alignItems="center" justifyContent="center" style={{ height: '100%', marginTop: "20px" }}>
                        <Panel header="Sign in" bordered style={{ width: 400 }}>
                            <Form fluid>
                                <Form.Group>
                                    <Form.ControlLabel>Email address</Form.ControlLabel>
                                    <Input name="email" type="text" value={email} onChange={v => setEmail(v)} autoComplete="off" />
                                </Form.Group>
                                <Form.Group>
                                    <Form.ControlLabel>Password</Form.ControlLabel>

                                    <InputGroup inside>
                                        <Input type={visible ? 'text' : 'password'} onChange={setPassword}/>
                                        <InputGroup.Button onClick={handleChange}>
                                            {visible ? <FaRegEye /> : <FaRegEyeSlash />}
                                        </InputGroup.Button>
                                    </InputGroup>
                                </Form.Group>

                                <VStack spacing={10}>
                                    <Button appearance="primary" block onClick={signIn}>
                                        Sign in
                                    </Button>
                                    {/* <a href="/forget-password">Forgot password?</a> */}
                                </VStack>
                            </Form>

                            <Divider>OR</Divider>

                            <Button endIcon={<FaEdit />} block href="/forget-password">
                                Forget Password
                            </Button>
                        </Panel>
                    </Stack>
                </Content>
            </Container>
        </>
    )
}