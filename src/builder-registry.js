import { PlaceCard, ActivitySelector, StatCard, ProfileHeader, NavButton } from './components/BuilderComponents';
import ParticleBackground from './components/ParticleBackground';

// 👇 Note: Hum 'function' call nahi kar rahe, bas ek List bana rahe hain
export const CUSTOM_COMPONENTS = [
  {
    name: 'StatCard',
    component: StatCard,
    inputs: [
      { name: 'title', type: 'string', defaultValue: 'Total Dist' },
      { name: 'value', type: 'string', defaultValue: '0 km' },
      { name: 'sub', type: 'string', defaultValue: 'This week' },
      { name: 'icon', type: 'string', defaultValue: 'map' },
      { name: 'color1', type: 'color', defaultValue: '#0da2e7' },
      { name: 'color2', type: 'color', defaultValue: '#3b82f6' },
    ],
  },
  {
    name: 'PlaceCard',
    component: PlaceCard,
    inputs: [
      { name: 'title', type: 'string', defaultValue: 'Manali' },
      { name: 'description', type: 'string', defaultValue: 'Mountains' },
      { name: 'image', type: 'file', allowedFileTypes: ['jpeg', 'png'] },
      { name: 'tag', type: 'string', defaultValue: 'Winter' },
      { name: 'onPress', type: 'action' } 
    ],
  },
  {
    name: 'ActivitySelector',
    component: ActivitySelector,
    inputs: [
      { 
        name: 'activities', 
        type: 'list', 
        defaultValue: [{ name: 'Trekking', icon: 'hiking' }],
        subFields: [{ name: 'name', type: 'string' }, { name: 'icon', type: 'string' }] 
      }
    ],
  },
  {
    name: 'ProfileHeader',
    component: ProfileHeader,
    inputs: [
      { name: 'name', type: 'string', defaultValue: 'User' },
      { name: 'badge', type: 'string', defaultValue: 'Explorer' },
    ],
  },
  {
    name: 'NavButton',
    component: NavButton,
    inputs: [
      { name: 'title', type: 'string', defaultValue: 'Go Next' },
      { name: 'routeName', type: 'string', defaultValue: 'PackingScreen' },
    ],
  },
  {
    name: 'ParticleBackground',
    component: ParticleBackground,
    inputs: [],
  }
];