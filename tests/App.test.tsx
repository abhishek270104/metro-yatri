import ReactTestRenderer, { act } from 'react-test-renderer';
import App from '../App';

test('asks for a starting station first', async () => {
  let app: ReactTestRenderer.ReactTestRenderer | undefined;
  await act(async () => {
    app = ReactTestRenderer.create(<App />);
  });
  expect(JSON.stringify(app?.toJSON())).toContain('Pick your starting station');
});
