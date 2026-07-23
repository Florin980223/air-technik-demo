# Project Map

## 1. Product goal

Sistemul digitalizează procesul de la cererea clientului până la
finalizarea producției și notificarea clientului.

## 2. User roles

### Administrator

- gestionează utilizatorii;
- configurează platforma;
- configurează rolurile și integrările;
- vede toate datele.

### Sales employee

- gestionează cererile;
- gestionează clienții;
- creează și trimite oferte;
- transformă ofertele acceptate în comenzi;
- urmărește statusul comenzilor.

### Production employee

- vede comenzile de lucru;
- vede produsele și documentele tehnice;
- actualizează progresul;
- finalizează pașii de producție;
- marchează comanda ca finalizată.

### Client

- vede propriile comenzi;
- urmărește statusurile;
- descarcă documente;
- primește notificări;
- poate plasa o comandă.

## 3. Application areas

### Internal platform

- Dashboard
- Inbox
- Quotes
- Orders
- Clients
- Products
- Stock
- Settings

### Client portal

- Dashboard
- My orders
- Place order
- Documents
- Notifications
- Profile

### Production platform

- Production dashboard
- Work orders
- Order details
- Production calendar
- Tasks
- Technical documents
- Messages

## 4. MVP workflow

1. A sales employee creates a client.
2. Products and stock quantities are registered.
3. A client inquiry is registered.
4. Inquiry products and quantities are added.
5. A draft quote is created.
6. A sales employee verifies the quote.
7. The quote is marked as sent.
8. The client accepts the quote.
9. The quote becomes an order.
10. A production job is created.
11. Production updates the work status.
12. Production marks the work as completed.
13. The client sees the completed status.

## 5. Human approval points

Human confirmation is required for:

- sending a quote;
- accepting special orders;
- converting an accepted quote into an order;
- starting production;
- marking production as completed.

## 6. Not included in the first MVP

The first version will not include:

- real email integration;
- WinMENTOR integration;
- WhatsApp integration;
- real AI email extraction;
- automatic PDF sending;
- automatic inventory synchronization.

These will be added only after the core workflow is stable.

## 7. Definition of done for the MVP

The MVP is complete when:

- every user sees only the allowed area;
- clients and products can be created;
- stock can be updated;
- an inquiry can become a quote;
- an accepted quote can become an order;
- an order can enter production;
- production status can be updated;
- the client can see the final status;
- important operations are tested;
- the application can be run locally from documented steps.