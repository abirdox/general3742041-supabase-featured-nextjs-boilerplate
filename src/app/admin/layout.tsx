'use client'

import React from "react";
import { Container, Header, Content, Footer, Sidebar} from 'rsuite';
import { AuthWrapper } from "./authWrapper";
import './style.scss'

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {

  return (
    <AuthWrapper>
      <Container>
        <Sidebar>Sidebar</Sidebar>
        <Container>
          <Header>Header</Header>
          <Content>{children}</Content>
          <Footer>Footer</Footer>
        </Container>
      </Container>
    </AuthWrapper>
  );
}