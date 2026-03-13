import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { clipboardOutline, homeOutline, person } from 'ionicons/icons';
import Players from './pages/Tab1';
import Clubs from './pages/Tab2';
import Managers from './pages/Tab3';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/players">
            <Players />
          </Route>
          <Route exact path="/clubs">
            <Clubs />
          </Route>
          <Route path="/managers">
            <Managers />
          </Route>
          <Route exact path="/">
            <Redirect to="/players" />
          </Route>
        </IonRouterOutlet>
        <IonTabBar slot="bottom">
          <IonTabButton tab="players" href="/players">
            <IonIcon aria-hidden="true" icon={person} />
            <IonLabel>Players</IonLabel>
          </IonTabButton>
          <IonTabButton tab="clubs" href="/clubs">
            <IonIcon aria-hidden="true" icon={homeOutline} />
            <IonLabel>Clubs</IonLabel>
          </IonTabButton>
          <IonTabButton tab="managers" href="/managers">
            <IonIcon aria-hidden="true" icon={clipboardOutline} />
            <IonLabel>Managers</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
