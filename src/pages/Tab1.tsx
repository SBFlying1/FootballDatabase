import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonSearchbar } from '@ionic/react';
import './Tab1.css';

const Players: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Players</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Players</IonTitle>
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
              <th className="club">Club</th>
              <th className="age">Age</th>
              <th className="position">Position</th>
            </tr>
          </thead>
          <tbody>
            <tr className="darkgray">
              <td>Tolu Arokodare</td>
              <td>Nigeria</td>
              <td>Wolverhampton Wanderers</td>
              <td>25</td>
              <td>ST</td>
            </tr>
            <tr className="gray">
              <td>Harvey Barnes</td>
              <td>England</td>
              <td>Newcastle United</td>
              <td>28</td>
              <td>LW</td>
            </tr>
            <tr className="darkgray">
              <td>Antonee Robinson</td>
              <td>United States</td>
              <td>Fulham</td>
              <td>28</td>
              <td>LB</td>
            </tr>
            <tr className="gray">
              <td>David Raya</td>
              <td>Spain</td>
              <td>Arsenal</td>
              <td>30</td>
              <td>GK</td>
            </tr>
          </tbody>
        </table>
      </IonContent>
    </IonPage>
  );
};

export default Players;
