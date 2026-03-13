import './ExploreContainer.css';

interface ContainerProps {
  name: string;
}

const ExploreContainer: React.FC<ContainerProps> = ({ name }) => {
  return (
    <div className="container">
      <strong>{name}</strong>
      <table>
        <tr>
          <th>Player</th>
          <th>Country</th>
          <th>Club</th>
          <th>Age</th>
          <th>Position</th>
        </tr>
      </table>
    </div>
  );
};

export default ExploreContainer;
