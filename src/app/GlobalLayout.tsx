import styled from '@emotion/styled';
import Header from '../features/header/components/Header';
import './styles/global.css';
import { Outlet } from 'react-router';

function GlobalLayout() {
  return (
    <Layout>
      <Header />
      <Main>
        <Outlet />
      </Main>
    </Layout>
  );
}

export default GlobalLayout;

const Layout = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Main = styled.main`
  flex: 1;
`;
