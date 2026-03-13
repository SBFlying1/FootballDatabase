import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonSearchbar } from '@ionic/react';
import './Tab2.css';

const Clubs: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Clubs</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Clubs</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div className="searchbar">
          <IonSearchbar></IonSearchbar>
        </div>
        <table>
          <thead>
            <tr>
              <th className="name">Name</th>
              <th className="country">Country</th>
              <th className="city">City</th>
              <th className="foundingyear">Founding Year</th>
            </tr>
          </thead>
          <tbody>
            <tr className="darkgray">
              <td>Manchester City</td>
              <td>England</td>
              <td>Manchester</td>
              <td>1880</td>
            </tr>
            <tr className="gray">
              <td>Chelsea</td>
              <td>England</td>
              <td>London</td>
              <td>1905</td>
            </tr>
            <tr className="darkgray">
              <td>Tottenham Hotspur</td>
              <td>England</td>
              <td>London</td>
              <td>1882</td>
            </tr>
            <tr className="gray">
              <td>Everton</td>
              <td>England</td>
              <td>Liverpool</td>
              <td>1878</td>
            </tr>
          </tbody>
        </table>
      </IonContent>
    </IonPage>
  );
};

export default Clubs;
