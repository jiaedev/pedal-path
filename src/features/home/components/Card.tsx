import styled from '@emotion/styled';
import { theme } from '../../../app/styles/theme';
import type { PathInfo } from '../../../pages/Home';
import { useNavigate } from 'react-router';

function Card({ path }: { path: PathInfo }) {
  const navigate = useNavigate();

  return (
    <Layout onClick={() => navigate(`ride/${path.id}`)}>
      <Title>
        From
        <PointText>{path.from}</PointText>
        To
        <PointText>{path.to}</PointText>
      </Title>
    </Layout>
  );
}

export default Card;

const Layout = styled.div`
  width: 280px;
  height: 300px;
  display: flex;
  background: ${theme.colors.softMint};
  border-radius: 16px;
  padding: 16px;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.02);
  }
`;

const Title = styled.div`
  display: flex;
  flex-direction: column;
  color: ${theme.colors.deepTeal};
  font-size: 48px;
  font-weight: 700;
`;

const PointText = styled.span`
  color: ${theme.colors.softPink};
`;
