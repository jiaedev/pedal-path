import styled from '@emotion/styled';
import { theme } from '../../../app/styles/theme';
import { useNavigate } from 'react-router';

function Header() {
  const navigate = useNavigate();

  return (
    <Layout>
      <Logo onClick={() => navigate('/')}>PEDAL PATH</Logo>
    </Layout>
  );
}

export default Header;

const Layout = styled.header`
  height: ${theme.layout.headerHeight};
  display: flex;
  align-items: center;
  padding: 16px;
  background: ${theme.colors.softMint};
`;

const Logo = styled.div`
  display: flex;
  color: ${theme.colors.deepTeal};
  font-size: clamp(
    ${theme.fontSizes.header.min},
    ${theme.fontSizes.header.vw},
    ${theme.fontSizes.header.max}
  );
  font-weight: 700;
  cursor: pointer;
`;
