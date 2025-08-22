import styled from '@emotion/styled';
import { theme } from '../app/styles/theme';
import Card from '../features/home/components/Card';

export interface PathInfo {
  id: string;
  from: string;
  to: string;
}

const pathList: PathInfo[] = [
  {
    id: 'from-home-to-work',
    from: 'Home',
    to: 'Work',
  },
  {
    id: 'from-home-to-drumming',
    from: 'Home',
    to: 'Drumming',
  },
  {
    id: 'from-home-to-baking',
    from: 'Home',
    to: 'Baking',
  },
  {
    id: 'from-home-to-library',
    from: 'Home',
    to: 'Library',
  },
];

function Home() {
  return (
    <Layout>
      <CardContainer>
        {pathList.map((path) => (
          <Card key={path.id} path={path} />
        ))}
      </CardContainer>
    </Layout>
  );
}

export default Home;

const Layout = styled.div`
  height: 100%;
  background: linear-gradient(
    135deg,
    ${theme.colors.white},
    ${theme.colors.softPink}
  );
`;

const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, auto);
  justify-content: center;
  padding: 10px;
  gap: 10px;
`;
