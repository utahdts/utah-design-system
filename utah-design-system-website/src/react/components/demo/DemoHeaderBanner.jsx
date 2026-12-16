import { Button, Select, SelectOption, TextInput } from '@utahdts/utah-design-system';
import { renderHeaderBanner } from '@utahdts/utah-design-system-header';
import { useImmer } from 'use-immer';
import { useCallback } from 'react';

const defaultFormState = {
  title: 'Notice',
  message: 'Your message',
  linkText: 'Learn more',
  link: 'https://designsystem.utah.gov',
  backgroundColor: 'yellow',
  icon: 'info',
  placement: 'above',
  id: 'test-banner',
};

export function DemoHeaderBanner() {
  const [formState, setFormState] = useImmer(defaultFormState);

  const displayBanner = useCallback(() => {
    const banner = document.getElementById(defaultFormState.id);
    if (banner) banner.remove();

    const bannersRead = localStorage.getItem('bannersRead') || '{}';
    const bannersInStorage = JSON.parse(bannersRead);
    if (Object.keys(bannersInStorage).includes(defaultFormState.id)) {
      delete bannersInStorage[defaultFormState.id];
      localStorage.setItem('bannersRead', JSON.stringify(bannersInStorage));
    }

    renderHeaderBanner(formState);
  }, [formState]);

  return (
    <div>
      <form className="form form--stacked">
        <TextInput
          id="banner-title"
          label="Title"
          value={formState.title}
          onChange={(e) => setFormState((draftState) => {
            draftState.title = e.target.value;
          })}
        />
        <TextInput
          id="banner-message"
          label="Message"
          value={formState.message}
          onChange={(e) => setFormState((draftState) => {
            draftState.message = e.target.value;
          })}
        />
        <TextInput
          id="banner-link"
          label="Link Text"
          value={formState.linkText}
          onChange={(e) => setFormState((draftState) => {
            draftState.linkText = e.target.value;
          })}
        />
        <Select
          id="banner-color"
          label="Appearance"
          value={formState.backgroundColor}
          onChange={(e) => setFormState((draftState) => {
            draftState.backgroundColor = e.target.value;
          })}
        >
          <SelectOption label="Red" value="red" />
          <SelectOption label="Orange" value="orange" />
          <SelectOption label="Yellow" value="yellow" />
          <SelectOption label="Green" value="green" />
          <SelectOption label="Blue" value="blue" />
          <SelectOption label="Navy" value="navy" />
          <SelectOption label="White" value="white" />
          <SelectOption label="Black" value="black" />
        </Select>
        <Select
          id="banner-icon"
          label="Icon"
          value={formState.icon}
          onChange={(e) => setFormState((draftState) => {
            draftState.icon = e.target.value;
          })}
        >
          <SelectOption label="None" value="none" />
          <SelectOption label="Warning" value="warning" />
          <SelectOption label="Info" value="info" />
          <SelectOption label="Alert" value="alert" />
          <SelectOption label="Help" value="help" />
        </Select>
        <Select
          id="banner-placement"
          label="Placement"
          value={formState.placement}
          onChange={(e) => setFormState((draftState) => {
            draftState.placement = e.target.value;
          })}
        >
          <SelectOption label="Above" value="above" />
          <SelectOption label="Below" value="below" />
        </Select>
        <div className="form-example__buttons">
          <Button onClick={displayBanner} className="font-semi-bold button--solid button--primary-color">Apply</Button>
        </div>
      </form>
    </div>
  )
}

