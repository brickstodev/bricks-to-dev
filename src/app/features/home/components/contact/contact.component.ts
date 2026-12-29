import { Component } from '@angular/core';
import { Contact } from '../../interfaces/contact.interface';
import { CONTACT } from '../../constants/contact.constants';
import { getContactEmail } from '../../utils/contact.utils';

@Component({
  selector: 'app-contact',
  styleUrl: './contact.component.scss',
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  protected readonly CONTACT: Contact = CONTACT;

  protected readonly email: string | null = getContactEmail(CONTACT.email);
}
