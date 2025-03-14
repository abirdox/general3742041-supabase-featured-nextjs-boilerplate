'use client'

import AdminView from "@/views/admin/admin.view";
import { Suspense } from "react";
import Loading from "../loading";
import { Col, Grid, Row } from "rsuite";

export default function Home() {
  return (
    <>
      <Grid fluid>
        <Row className="show-grid">
          <Col xs={24} sm={24} md={24} lg={18} lgPush={3} >
            <Suspense fallback={<Loading />}>
              <AdminView />
            </Suspense>
          </Col>
        </Row>
      </Grid>
    </>
  );
}
