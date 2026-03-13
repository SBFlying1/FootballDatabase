import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonSearchbar } from '@ionic/react';
import './Tab3.css';

const Managers: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Managers</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Managers</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div className="searchbar">
          <IonSearchbar></IonSearchbar>
        </div>
        <table>
          <thead>
            <tr>
              <th className="name2">Name</th>
              <th className="country2">Country</th>
              <th className="club">Club</th>
              <th className="age">Age</th>
            </tr>
          </thead>
          <tbody>
            <tr className="darkgray">
              <td>Pep Guardiola</td>
              <td>Spain</td>
              <td>Manchester City</td>
              <td>55</td>
            </tr>
            <tr className="gray">
              <td>Mikel Arteta</td>
              <td>Spain</td>
              <td>Arsenal</td>
              <td>43</td>
            </tr>
            <tr className="darkgray">
              <td>David Moyes</td>
              <td>Scotland</td>
              <td>Everton</td>
              <td>62</td>
            </tr>
            <tr className="gray">
              <td>Nuno Espirito Santo</td>
              <td>Portugal</td>
              <td>West Ham United</td>
              <td>52</td>
            </tr>
          </tbody>
        </table>
      </IonContent>
    </IonPage>
  );
};

export default Managers;
