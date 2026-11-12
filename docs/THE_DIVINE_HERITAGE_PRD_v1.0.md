---
date: 11 November 2026
status: Draft for stakeholder review
subtitle: PRD v1.0 \| Product definition and delivery requirements
title: THE DIVINE HERITAGE --- Product Requirements Document
---

# THE DIVINE HERITAGE

## Product Requirements Document (PRD)

**Version:** 1.0\
**Prepared:** 11 November 2026\
**Status:** Draft for stakeholder review\
**Product owner:** Mr Emmanuel\
**Product delivery lead:** Development team

> **Document status:** This PRD consolidates the product direction and
> requirements discussed so far. Requirements marked **Proposed** or
> **To confirm** are planning assumptions, not final stakeholder
> approvals. Confirm them with Mr Emmanuel before treating them as
> contractual scope.

------------------------------------------------------------------------

# 1. Executive summary

THE DIVINE HERITAGE is a personal-brand and commerce website for Mr
Emmanuel. It will present his identity, work, ideas, publications,
programmes and achievements through a polished public website, while
providing an administrative workspace for managing website content and
commercial operations.

The platform is intended to do more than act as an online brochure. It
should give visitors a clear understanding of Mr Emmanuel and his work,
help them discover relevant content and products, and provide a
trustworthy path to enquire, subscribe, purchase and receive products.

The initial commerce capability is expected to support both digital and
physical products. **Final Year Chronicles** has been discussed as an
initial product, with a digital edition and a possible physical edition.
Its exact launch date, formats, pricing and fulfilment arrangements must
be confirmed.

The initial release should prioritise a strong public experience,
manageable content administration, reliable checkout and payment
handling, and secure delivery of digital purchases. Features that are
not necessary for the first launch should be deferred rather than making
the first version unnecessarily complex.

# 2. Product vision

To establish THE DIVINE HERITAGE as a credible, memorable and useful
digital home for Mr Emmanuel's identity, work, ideas and
offerings---connecting visitors to his story, content, products and
opportunities to engage.

## 2.1 Product principles

1.  **Authenticity:** The website must represent Mr Emmanuel accurately.
    Do not publish invented biography, credentials, testimonials,
    achievements or claims.
2.  **Clarity:** Visitors should quickly understand who Mr Emmanuel is,
    what he does and what they can explore or purchase.
3.  **Trust:** Product information, pricing, checkout, payment
    confirmation, policies and customer communication must be clear.
4.  **Ease of management:** Routine content and product updates should
    not require a developer.
5.  **Mobile-first usability:** Core journeys must work well on phones,
    tablets and desktop computers.
6.  **Security:** Customer information, administrator access, payments
    and digital files must be protected.
7.  **Room to grow:** The architecture should allow additional products,
    content types and services without rebuilding the platform.

# 3. Goals and success measures

## 3.1 Product goals

-   Establish a central, professional online presence for THE DIVINE
    HERITAGE.
-   Communicate Mr Emmanuel's story, values, work and offerings.
-   Make publications and other products easy to discover.
-   Enable customers to purchase eligible products online.
-   Deliver digital products securely after verified payment.
-   Support the administration of products, orders, content and customer
    enquiries.
-   Build an opted-in email audience through a newsletter.
-   Provide a maintainable foundation for future improvements.

## 3.2 Success metrics

The product owner and development team should establish launch baselines
and targets. Suggested measures include:

  -----------------------------------------------------------------------
  Area                                Measure
  ----------------------------------- -----------------------------------
  Discovery                           Visits to key public pages and
                                      product pages

  Engagement                          Product detail views, contact
                                      submissions and newsletter sign-ups

  Commerce                            Checkout initiation, completed
                                      orders and checkout conversion

  Payments                            Successful payment rate and payment
                                      reconciliation exceptions

  Digital fulfilment                  Successful download-entitlement
                                      creation and download completion

  Physical fulfilment                 Orders awaiting dispatch and orders
                                      marked delivered

  Content operations                  Time required for an administrator
                                      to publish or update content

  Reliability                         Availability, error rate and failed
                                      transaction/webhook count

  Performance                         Core Web Vitals and page load
                                      performance on mobile
  -----------------------------------------------------------------------

**Proposed initial performance targets:** LCP no more than 2.5 seconds,
INP no more than 200 milliseconds and CLS no more than 0.1 at the 75th
percentile, measured on eligible real-user visits.

# 4. Users and audiences

## 4.1 Primary audiences

### A. General visitors

People discovering Mr Emmanuel through referrals, search engines, social
media or shared links.

**Needs** - Understand who Mr Emmanuel is. - Explore his story, work,
achievements and published content. - Find the right way to make contact
or follow updates.

### B. Readers and prospective customers

People interested in books, publications or other products offered
through the website.

**Needs** - Understand what a product contains and who it is for. - See
accurate pricing, format and availability. - Purchase through a clear,
trustworthy checkout. - Receive digital purchases or understand physical
delivery arrangements.

### C. Newsletter subscribers

People who want to receive updates and relevant communications.

**Needs** - Subscribe easily and knowingly. - Understand what type of
communication they are signing up for. - Unsubscribe without unnecessary
friction.

### D. Website administrators

Authorised people responsible for maintaining the website and handling
operations.

**Needs** - Sign in securely. - Manage content, products, prices and
availability. - Review orders and payment states. - Handle enquiries and
newsletter records. - Understand important operational issues.

## 4.2 Roles

  -----------------------------------------------------------------------
  Role                                Access
  ----------------------------------- -----------------------------------
  Visitor                             Public pages and public product
                                      catalogue

  Customer                            Checkout and order-related access;
                                      customer account is not required
                                      for the initial release unless
                                      approved

  Administrator                       Assigned content and operational
                                      management permissions

  Super Administrator                 Full administrative access,
                                      including administrator and
                                      critical settings management
  -----------------------------------------------------------------------

Role permissions must be enforced by the server, not merely hidden in
the interface.

# 5. Scope

## 5.1 Proposed MVP scope

The first release is expected to include:

-   Responsive public website.
-   Home page and core brand-information pages.
-   About/profile content.
-   Portfolio or work showcase, if approved content is supplied.
-   Achievements and publications/writing sections, where approved
    content exists.
-   Product catalogue and product detail pages.
-   Shopping cart and checkout.
-   Paystack payment integration.
-   Order creation and payment verification.
-   Secure delivery of digital products.
-   Basic physical-order management, if physical products are available
    at launch.
-   Contact/enquiry form.
-   Newsletter subscription using Brevo.
-   Secure administrator authentication.
-   Admin dashboard and content/product/order management.
-   Essential policy pages.
-   Search-engine metadata and analytics readiness.

## 5.2 Out of scope for the initial release unless separately approved

-   A public community, discussion forum or social network.
-   Member-to-member messaging.
-   A complex learning-management system.
-   Live events, livestreaming or event ticketing.
-   Native Android or iOS applications.
-   Multi-vendor marketplace functionality.
-   Automated courier integrations.
-   Advanced loyalty, affiliate or referral systems.
-   Multi-currency settlement and complex tax automation.
-   Customer reviews and ratings.
-   AI chatbot or AI-generated content features.

These items may be considered in later phases. The existence of a
community feature must not be assumed; it requires explicit confirmation
from Mr Emmanuel.

# 6. Information architecture

## 6.1 Proposed public navigation

The final navigation labels should follow the approved brand content and
design.

  -----------------------------------------------------------------------
  Section                             Purpose
  ----------------------------------- -----------------------------------
  Home                                Introduce the brand and guide
                                      visitors to key areas

  About                               Present Mr Emmanuel's approved
                                      biography, values and story

  Portfolio / Work                    Showcase selected projects, work or
                                      initiatives, if applicable

  Books / Store                       Display available publications and
                                      products

  Programmes                          Present programmes or initiatives,
                                      if confirmed as part of the brand

  Achievements                        Highlight verified milestones and
                                      recognition

  Writing                             Publish articles, reflections or
                                      other written content

  Contact                             Provide a way to send enquiries

  Newsletter                          Allow visitors to opt in to updates
  -----------------------------------------------------------------------

The navigation may combine or rename sections to avoid duplication. For
example, "Books" may be a category within "Store" rather than a separate
top-level destination.

## 6.2 Proposed public routes

-   `/`
-   `/about`
-   `/portfolio`
-   `/portfolio/[slug]`
-   `/books` or `/store`
-   `/books/[slug]` or `/store/[slug]`
-   `/programmes`
-   `/programmes/[slug]`
-   `/achievements`
-   `/writing`
-   `/writing/[slug]`
-   `/contact`
-   `/cart`
-   `/checkout`
-   `/order/success`
-   `/order/failed`
-   `/track-order` (only if a tracking workflow is approved)
-   `/privacy`
-   `/terms`
-   `/refund-policy`
-   `/shipping-policy`
-   `/digital-product-policy`

The final route structure should be simplified after the content
inventory and navigation design are approved.

## 6.3 Proposed admin routes

-   `/admin/login`
-   `/admin/forgot-password`
-   `/admin/reset-password`
-   `/admin`
-   `/admin/content`
-   `/admin/portfolio`
-   `/admin/achievements`
-   `/admin/writing`
-   `/admin/programmes`
-   `/admin/products`
-   `/admin/categories`
-   `/admin/orders`
-   `/admin/discounts`
-   `/admin/customers`
-   `/admin/newsletter`
-   `/admin/enquiries`
-   `/admin/administrators`
-   `/admin/settings`

Only modules required for the approved MVP should be implemented
initially.

# 7. Functional requirements

Priority definitions:

-   **Must:** Required for the MVP to be considered launch-ready.
-   **Should:** Valuable, but can be deferred if necessary.
-   **Could:** Optional enhancement.
-   **Later:** Not part of the initial release.

## 7.1 Public website and content

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  PUB-01                  Visitors can access the Must
                          website without signing 
                          in.                     

  PUB-02                  The home page           Must
                          communicates the brand  
                          identity and directs    
                          visitors to important   
                          content and offerings.  

  PUB-03                  Visitors can read the   Must
                          approved About/profile  
                          information.            

  PUB-04                  Visitors can browse     Must
                          published products and  
                          view product details.   

  PUB-05                  Visitors can browse     Should
                          approved portfolio/work 
                          items, if this section  
                          is included.            

  PUB-06                  Visitors can browse     Should
                          published               
                          writing/articles, if    
                          this section is         
                          included.               

  PUB-07                  Visitors can view       Should
                          verified achievements,  
                          if supplied and         
                          approved.               

  PUB-08                  Unpublished or draft    Must
                          content is not exposed  
                          publicly.               

  PUB-09                  Public pages have       Must
                          appropriate page        
                          titles, descriptions    
                          and share metadata.     

  PUB-10                  Visitors can navigate   Must
                          the website using       
                          keyboard and assistive  
                          technology.             
  -----------------------------------------------------------------------

### Content publishing behaviour

-   Administrators can create, edit, preview, publish and unpublish
    supported content.
-   Content should support a title, slug, body, cover image, summary,
    status and timestamps where relevant.
-   Slugs must be unique.
-   Deleting content should be restricted where it is referenced by
    orders or other records.
-   The system should support a draft state so incomplete content is not
    accidentally published.

## 7.2 Product catalogue

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  PRD-01                  Administrators can      Must
                          create and edit         
                          products.               

  PRD-02                  Products can be         Must
                          classified as digital   
                          or physical.            

  PRD-03                  A product can have a    Must
                          name, slug,             
                          description, images,    
                          price and publication   
                          status.                 

  PRD-04                  Product pages display   Must
                          accurate format, price  
                          and availability        
                          information.            

  PRD-05                  Administrators can mark Must
                          a product as active,    
                          draft or unavailable.   

  PRD-06                  Physical products can   Should
                          have stock quantities   
                          where inventory         
                          tracking is enabled.    

  PRD-07                  Products can support    Should
                          variants such as format 
                          or edition when needed. 

  PRD-08                  Product categories can  Should
                          be managed by           
                          authorised              
                          administrators.         

  PRD-09                  The system can support  Should
                          discount codes if       
                          discount functionality  
                          is approved for MVP.    
  -----------------------------------------------------------------------

### Initial product consideration

**Final Year Chronicles** has been discussed as a possible initial
product, with a digital edition and a possible physical edition. Before
publication, the owner must confirm:

-   Official product title and description.
-   Product cover and other approved imagery.
-   Digital file format and final file.
-   Whether a physical edition will be sold at launch.
-   Price for each edition.
-   Stock quantity, if applicable.
-   Availability/launch date.
-   Delivery regions and shipping charges, if applicable.
-   Refund and replacement rules.

No unconfirmed product details should be published.

## 7.3 Cart and checkout

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  CHK-01                  Visitors can add an     Must
                          available product to a  
                          shopping cart.          

  CHK-02                  Visitors can change     Must
                          quantities or remove    
                          items from the cart.    

  CHK-03                  The cart displays item  Must
                          names, quantities,      
                          prices and subtotal.    

  CHK-04                  The checkout collects   Must
                          the information         
                          necessary to fulfil the 
                          order.                  

  CHK-05                  Physical orders collect Must when physical
                          a delivery address and  products are sold
                          contact details.        

  CHK-06                  Digital-only orders do  Must
                          not require an          
                          unnecessary shipping    
                          address.                

  CHK-07                  The server recalculates Must
                          prices and totals;      
                          client-submitted totals 
                          are never trusted.      

  CHK-08                  The customer sees an    Must
                          order summary before    
                          proceeding to payment.  

  CHK-09                  The system prevents     Must
                          checkout for            
                          unavailable products.   

  CHK-10                  The customer receives a Must
                          clear outcome after     
                          payment processing.     
  -----------------------------------------------------------------------

### Checkout approach

**Proposed:** Guest checkout for the initial release. Customers should
not be forced to create an account just to purchase.

The checkout should collect only information required for payment
communication and fulfilment. Any future customer account feature should
be justified by a defined customer need.

## 7.4 Payments

Paystack is the proposed payment provider.

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  PAY-01                  The server creates a    Must
                          payment transaction     
                          using the official      
                          payment provider API.   

  PAY-02                  The customer is         Must
                          redirected to or        
                          presented with the      
                          provider's approved     
                          payment experience.     

  PAY-03                  The server verifies     Must
                          payment status with the 
                          provider before marking 
                          an order as paid.       

  PAY-04                  The system processes    Must
                          payment webhooks        
                          securely.               

  PAY-05                  Webhook processing is   Must
                          idempotent so duplicate 
                          notifications do not    
                          duplicate fulfilment.   

  PAY-06                  Failed, abandoned and   Must
                          pending payments are    
                          represented accurately. 

  PAY-07                  Payment records are     Must
                          linked to the           
                          corresponding order.    

  PAY-08                  Administrators can      Must
                          inspect payment status  
                          and relevant            
                          transaction references. 

  PAY-09                  Refund handling follows Should
                          an owner-approved       
                          process and is          
                          recorded.               
  -----------------------------------------------------------------------

### Payment rules

-   Secret API keys must remain on the server and must never be exposed
    in browser code.
-   The application must not treat a browser redirect or success-page
    visit as proof of payment.
-   Payment amounts and currency must be calculated and validated on the
    server.
-   The system should store provider references and transaction states,
    not raw card details.
-   Payment and order status must be separate concepts.
-   Currency, settlement country and supported payment methods must be
    confirmed before implementation.

## 7.5 Digital product fulfilment

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  DIG-01                  A digital product is    Must
                          fulfilled only after    
                          verified successful     
                          payment.                

  DIG-02                  The system creates a    Must
                          download entitlement    
                          for the purchased       
                          digital item.           

  DIG-03                  Digital files are       Must
                          stored in               
                          private/protected       
                          storage.                

  DIG-04                  A download link is      Must
                          issued through an       
                          authorised mechanism,   
                          such as a short-lived   
                          signed URL.             

  DIG-05                  Unauthorised visitors   Must
                          cannot access private   
                          digital files by        
                          guessing a public file  
                          URL.                    

  DIG-06                  The system can record   Should
                          download events or      
                          attempts.               

  DIG-07                  Administrators can      Should
                          replace a digital asset 
                          without exposing its    
                          storage location.       
  -----------------------------------------------------------------------

Download expiry, download limits, resend policy and customer access
after a lost email must be decided by the product owner.

## 7.6 Physical product fulfilment

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  PHY-01                  Physical orders capture Must when physical
                          a valid delivery        items are sold
                          address and contact     
                          details.                

  PHY-02                  Administrators can view Must when physical
                          physical orders         items are sold
                          awaiting fulfilment.    

  PHY-03                  Administrators can      Must when physical
                          update fulfilment       items are sold
                          status.                 

  PHY-04                  The system records      Should
                          dispatch date and       
                          available tracking      
                          information.            

  PHY-05                  Customers receive       Should
                          relevant fulfilment     
                          updates.                

  PHY-06                  Inventory is adjusted   Should
                          according to the        
                          approved stock policy.  
  -----------------------------------------------------------------------

**Proposed initial operation:** Manual fulfilment managed from the admin
dashboard. Automated courier integrations are out of MVP scope unless a
delivery partner and API are confirmed.

Suggested fulfilment states:

`not_required` → `pending` → `processing` → `dispatched` → `delivered`

Additional states such as `cancelled`, `returned` or `failed_delivery`
may be added when the business policy is defined.

## 7.7 Contact and enquiries

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  CON-01                  Visitors can submit an  Must
                          enquiry through a       
                          contact form.           

  CON-02                  The form validates      Must
                          required fields and     
                          email format.           

  CON-03                  Submissions are stored  Must
                          for authorised          
                          administrators.         

  CON-04                  The system sends an     Should
                          acknowledgement or      
                          notification where      
                          configured.             

  CON-05                  The form includes spam  Must
                          protection and rate     
                          limiting.               
  -----------------------------------------------------------------------

The contact form should collect only the information needed to respond.
The owner must approve the fields and enquiry-handling process.

## 7.8 Newsletter and email

Brevo is the proposed email service.

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  EML-01                  Visitors can            Must
                          voluntarily subscribe   
                          to the newsletter.      

  EML-02                  The system validates    Must
                          and normalises email    
                          addresses.              

  EML-03                  Subscribers are stored  Must
                          with consent and        
                          subscription            
                          timestamps.             

  EML-04                  The system can          Must
                          synchronise subscribers 
                          with Brevo.             

  EML-05                  Transactional messages  Must
                          can be sent for         
                          relevant order events.  

  EML-06                  Newsletter messages are Must
                          sent only to eligible   
                          subscribers.            

  EML-07                  Each marketing email    Must
                          includes an unsubscribe 
                          mechanism.              

  EML-08                  Unsubscribed contacts   Must
                          are not re-added to     
                          marketing sends without 
                          renewed consent.        
  -----------------------------------------------------------------------

### Email categories

-   Transactional: order confirmation, payment outcome, digital delivery
    and fulfilment updates.
-   Marketing: newsletters, announcements and promotional campaigns.

Transactional and marketing consent must not be treated as
interchangeable. The final sender identity, domain authentication and
subscription confirmation policy must be agreed before launch.

## 7.9 Administration

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  ADM-01                  Administrators can sign Must
                          in through a protected  
                          admin area.             

  ADM-02                  Public visitors cannot  Must
                          create administrator    
                          accounts.               

  ADM-03                  Administrators can sign Must
                          out.                    

  ADM-04                  Administrators can      Should
                          reset their password    
                          through a secure        
                          process.                

  ADM-05                  The dashboard displays  Should
                          useful operational      
                          summaries.              

  ADM-06                  Administrators can      Must
                          manage approved content 
                          types.                  

  ADM-07                  Administrators can      Must
                          manage products and     
                          product availability.   

  ADM-08                  Administrators can view Must
                          and manage orders.      

  ADM-09                  Sensitive actions are   Must
                          restricted by role.     

  ADM-10                  Important               Should
                          administrative actions  
                          are logged.             
  -----------------------------------------------------------------------

### Proposed dashboard overview

-   Total orders.
-   Recent orders.
-   Orders awaiting fulfilment.
-   Payment exceptions or failed transactions.
-   Active products.
-   Low-stock products, if inventory is enabled.
-   Recent enquiries.
-   Newsletter subscriber count.

Dashboard metrics must be derived from stored records and should not
imply financial figures that have not been reconciled.

## 7.10 Search and discovery

**Proposed MVP:** Basic navigation and category-based browsing.
Full-site search can be deferred unless the initial content catalogue is
large enough to justify it.

Future search may cover products, writing and portfolio items. Search
results must exclude drafts and unpublished content.

# 8. Key user journeys

## 8.1 Discover and learn

1.  Visitor opens the home page.
2.  Visitor understands the brand proposition.
3.  Visitor opens About, Work, Writing or another approved section.
4.  Visitor follows a relevant call to action or submits an enquiry.

**Success condition:** The visitor can find accurate information and a
clear next step without confusion.

## 8.2 Purchase a digital product

1.  Visitor opens the store.
2.  Visitor selects a digital product.
3.  Visitor reviews the product details and price.
4.  Visitor adds the product to the cart.
5.  Visitor proceeds to checkout.
6.  Visitor provides required contact details.
7.  Server validates the cart and calculates the total.
8.  Visitor completes payment through Paystack.
9.  Server verifies the transaction.
10. The order is marked paid.
11. The system creates a download entitlement.
12. The customer receives a delivery message with authorised access
    instructions.

**Success condition:** The customer receives access only after verified
payment, and the order/payment/download records are consistent.

## 8.3 Purchase a physical product

1.  Visitor selects a physical product.
2.  Visitor checks price and availability.
3.  Visitor adds the item to the cart.
4.  Visitor enters contact and delivery information.
5.  Server validates the order and total.
6.  Visitor completes payment.
7.  Server verifies payment.
8.  The order becomes eligible for fulfilment.
9.  Administrator processes and dispatches the order.
10. Customer receives relevant status updates.

**Success condition:** The order is paid, fulfilment is traceable and
the customer receives clear communication.

## 8.4 Subscribe to the newsletter

1.  Visitor enters an email address.
2.  Visitor is clearly informed that they are subscribing to updates.
3.  System validates the address and records consent.
4.  System synchronises the contact with Brevo.
5.  If double opt-in is enabled, the visitor confirms the subscription.
6.  Visitor receives an appropriate confirmation.

**Success condition:** Only eligible subscribers are included in
marketing campaigns.

## 8.5 Manage website content

1.  Administrator opens the admin login page.
2.  Administrator authenticates.
3.  Administrator opens the relevant content module.
4.  Administrator creates or edits content.
5.  Administrator previews the result.
6.  Administrator publishes or saves it as a draft.
7.  The public website displays only published content.

**Success condition:** Content changes are reflected accurately without
developer intervention.

# 9. Business rules

1.  A product must be active and available before it can be purchased.
2.  The server is the source of truth for product prices, discounts,
    stock and order totals.
3.  An order must have a unique order reference.
4.  An order is not considered paid until the payment provider's
    transaction has been verified server-side.
5.  A payment notification may be received more than once; processing
    must be safe to repeat.
6.  Digital fulfilment must not occur for pending, failed or unverified
    payments.
7.  Physical fulfilment must not begin until the payment and order are
    eligible under the approved policy.
8.  Order items must preserve the product title, selected variant, price
    and quantity at the time of purchase.
9.  Changes to a product's current price must not rewrite historical
    order prices.
10. Marketing emails must respect recorded subscription status and
    unsubscribe requests.
11. Only authorised administrators may access admin operations.
12. Critical administrator and payment actions should be auditable.
13. Published claims, biographies, testimonials and achievements must be
    approved by the owner.
14. Refund, cancellation, shipping and digital-access policies must be
    approved before launch.

# 10. Data and records

The following are conceptual data groups. The final schema and
relationships belong in the technical design/SRS.

  -----------------------------------------------------------------------
  Data group                          Purpose
  ----------------------------------- -----------------------------------
  Administrators and sessions         Secure admin identities and
                                      sessions

  Site settings                       Configurable brand and website
                                      settings

  Pages and content                   About, writing, portfolio,
                                      achievements and programme content

  Products and variants               Product catalogue, formats, prices
                                      and availability

  Product assets                      Product images and protected
                                      digital files

  Customers                           Contact details associated with
                                      purchases

  Carts and cart items                Temporary purchase selections

  Orders and order items              Purchase records and item snapshots

  Payments                            Payment provider references and
                                      transaction states

  Download entitlements               Authorised access to digital
                                      purchases

  Shipments/fulfilment                Physical order processing and
                                      delivery status

  Discounts                           Discount definitions and redemption
                                      records, if enabled

  Newsletter subscribers              Consent, status and synchronisation
                                      identifiers

  Enquiries                           Contact form submissions and
                                      response status

  Audit logs                          Important administrative and
                                      operational events

  Email logs                          Delivery attempts and message
                                      references where appropriate
  -----------------------------------------------------------------------

### Data minimisation

Collect only the data required to operate the product. Define retention
and deletion rules for enquiries, customer records, logs and other
personal information. Do not store payment card details.

# 11. Design and user experience requirements

## 11.1 Brand direction

The website should express the approved identity of THE DIVINE HERITAGE
and Mr Emmanuel. It should feel intentional, credible, refined and
memorable---not like a generic template or an overdecorated AI-generated
website.

A previously discussed direction includes a premium editorial experience
with a considered light palette, deep/royal blue, warm ivory, charcoal
and restrained muted-gold accents. The exact colours, typography and
component system must follow the approved design reference.

## 11.2 Layout and responsiveness

-   Design mobile-first, then adapt for tablet and desktop.
-   Keep navigation understandable and consistent.
-   Ensure buttons and form controls are comfortable to use on touch
    screens.
-   Avoid overcrowded pages and excessive animation.
-   Use consistent spacing, typography, colour and interaction patterns.
-   Provide visible loading, success, empty and error states.
-   Ensure checkout is simple and distraction-free.

## 11.3 Accessibility

Target WCAG 2.2 AA where practical.

-   Semantic page structure and headings.
-   Keyboard-accessible navigation and controls.
-   Visible focus states.
-   Labels and useful error messages for form fields.
-   Sufficient text/background contrast.
-   Alternative text for meaningful images.
-   Reduced-motion support.
-   Accessible status messages and dialogs.

# 12. Non-functional requirements

## 12.1 Performance

-   Optimise images and serve appropriate responsive sizes.
-   Avoid unnecessary client-side JavaScript.
-   Use caching and rendering strategies appropriate to each page.
-   Keep checkout and payment operations reliable.
-   Monitor Core Web Vitals after launch.

## 12.2 Security

-   Enforce authentication and role-based authorisation on the server.
-   Hash passwords using a recognised password-hashing algorithm if
    password authentication is used.
-   Use secure, HTTP-only and appropriately configured session cookies.
-   Validate and sanitise untrusted input.
-   Apply rate limits to authentication, contact, newsletter and
    checkout endpoints.
-   Protect against common web risks including XSS, CSRF where
    applicable, injection and insecure direct object references.
-   Keep secrets in environment variables or a managed secrets service.
-   Verify payment webhooks using the provider's documented signature
    procedure.
-   Make payment and fulfilment processing idempotent.
-   Restrict access to digital assets.
-   Keep dependencies updated and review security advisories.
-   Maintain backups and a recovery procedure.

## 12.3 Reliability and recovery

-   Errors must be logged with enough context to diagnose issues without
    exposing secrets or unnecessary personal data.
-   Failed email delivery must not silently reverse a successful
    payment.
-   Payment verification and webhook processing should be retryable
    safely.
-   Database backups and restoration procedures must be tested.
-   Administrators should be able to identify orders requiring manual
    attention.

## 12.4 Compatibility

Support current stable versions of major browsers, including Chrome,
Edge, Firefox and Safari, with responsive layouts for common mobile
devices.

## 12.5 Privacy

-   Publish a privacy policy before collecting personal information.
-   Explain the purpose of contact, checkout and newsletter data
    collection.
-   Obtain appropriate consent for marketing communications.
-   Restrict access to customer and enquiry records.
-   Establish retention and deletion procedures.
-   Review applicable Nigerian data-protection obligations and any other
    jurisdictions relevant to customers.

# 13. Integrations

  -----------------------------------------------------------------------
  Integration             Purpose                 Status
  ----------------------- ----------------------- -----------------------
  Paystack                Online payment          Proposed
                          processing              

  Brevo                   Transactional email and Proposed
                          newsletter operations   

  Object/file storage     Protected digital       To confirm
                          product files and media 

  Analytics               Traffic and conversion  To confirm
                          measurement             

  Hosting/platform        Application deployment  Proposed; final choice
                                                  to confirm

  Database hosting        Persistent application  To confirm
                          data                    

  Domain/DNS              Public website address  To confirm
                          and email-domain        
                          configuration           
  -----------------------------------------------------------------------

Integration credentials must be supplied by the account owner through a
secure process. They must never be committed to source control or shared
in public messages.

# 14. Proposed technology direction

The following is a planning direction based on the earlier technical
discussion, not a substitute for technical sign-off.

  -----------------------------------------------------------------------
  Layer                               Proposed direction
  ----------------------------------- -----------------------------------
  Web application                     Next.js with App Router

  Language                            TypeScript

  UI                                  React and Tailwind CSS

  Database                            PostgreSQL

  Data access                         ORM to be confirmed

  Authentication                      Secure server-managed admin
                                      authentication

  Payments                            Paystack

  Email                               Brevo

  File storage                        Private object storage to be
                                      selected

  Hosting                             Vercel is a candidate; confirm
                                      against application and storage
                                      needs
  -----------------------------------------------------------------------

The development SRS should define the final architecture, database
provider, ORM, storage provider, authentication implementation,
deployment strategy and environment configuration.

# 15. Analytics and reporting

The MVP should be instrumented to understand whether visitors can
discover content and complete purchases.

Suggested events:

-   `page_view`
-   `product_view`
-   `add_to_cart`
-   `remove_from_cart`
-   `begin_checkout`
-   `payment_initiated`
-   `purchase_completed`
-   `newsletter_subscribed`
-   `contact_submitted`
-   `digital_download_started`

Do not send sensitive personal information, payment secrets or full
customer details to analytics services. Analytics provider and consent
requirements must be confirmed.

# 16. Content requirements and owner responsibilities

The product owner should supply or approve:

-   Official logo and brand assets.
-   Approved biography and profile information.
-   Brand story, mission, values and key messages.
-   Approved photographs and image permissions.
-   Product names, descriptions, covers, prices and files.
-   Portfolio/work descriptions and links, if applicable.
-   Verified achievements and testimonials, if applicable.
-   Writing/articles and publication permissions.
-   Programme information, if applicable.
-   Contact details and official social links.
-   Legal policy wording, including privacy, terms, refund and shipping
    policies.
-   Newsletter purpose, sender identity and expected frequency.

The development team must not invent missing content. Temporary
placeholders should be clearly identified and removed or approved before
launch.

# 17. Release plan

## Phase 0 --- Discovery and sign-off

-   Confirm product goals and audiences.
-   Review the approved design reference.
-   Confirm navigation and content sections.
-   Confirm MVP scope and exclusions.
-   Resolve payment, email, storage and hosting decisions.
-   Collect content and product assets.
-   Approve policies.

**Exit condition:** Stakeholders approve the product scope, key journeys
and outstanding decisions.

## Phase 1 --- Foundation

-   Create repository and development environments.
-   Configure application framework and TypeScript.
-   Establish design tokens and shared components.
-   Configure database and migrations.
-   Set up environment-variable handling.
-   Configure linting, formatting and basic CI checks.

**Exit condition:** The application builds, runs and can connect to its
configured data services.

## Phase 2 --- Public website

-   Implement responsive layout and navigation.
-   Build home and approved brand pages.
-   Implement content rendering.
-   Add metadata, sitemap and robots configuration.
-   Add contact and newsletter interfaces.

**Exit condition:** Approved public pages work on mobile and desktop.

## Phase 3 --- Admin and content management

-   Implement secure admin authentication.
-   Add roles and permissions.
-   Build dashboard shell.
-   Implement approved content-management modules.
-   Add audit logging for critical actions.

**Exit condition:** Authorised administrators can safely manage approved
website content.

## Phase 4 --- Catalogue and checkout

-   Implement product catalogue.
-   Implement product detail pages.
-   Implement cart.
-   Implement checkout and server-side order creation.
-   Validate price, availability and order totals.

**Exit condition:** A valid order can be created and prepared for
payment.

## Phase 5 --- Payments and fulfilment

-   Integrate Paystack.
-   Implement payment verification and webhook handling.
-   Implement order/payment state transitions.
-   Implement protected digital delivery.
-   Implement physical fulfilment workflow if physical products are in
    launch scope.

**Exit condition:** Test purchases are reconciled correctly and
fulfilment is triggered only when authorised.

## Phase 6 --- Email, quality assurance and launch

-   Configure Brevo and sender-domain authentication.
-   Test transactional and marketing email flows.
-   Complete security, accessibility and responsive testing.
-   Configure production environment and backups.
-   Conduct owner acceptance testing.
-   Deploy and monitor launch.

**Exit condition:** All launch-blocking acceptance criteria pass and the
owner approves release.

# 18. Testing and acceptance criteria

## 18.1 Core acceptance criteria

The MVP is ready for release when:

1.  Public pages render correctly on supported screen sizes.
2.  Only approved and published content appears publicly.
3.  Administrators can authenticate and are prevented from accessing
    unauthorised modules.
4.  Administrators can manage the approved content and product types.
5.  Visitors can add available products to a cart and complete checkout.
6.  The server calculates and validates all prices and totals.
7.  A payment is marked successful only after server-side verification.
8.  Duplicate webhooks do not create duplicate orders or duplicate
    fulfilment.
9.  Digital files are inaccessible to unauthorised users.
10. A verified digital purchase creates the correct download
    entitlement.
11. Physical orders, if enabled, can be reviewed and moved through the
    approved fulfilment process.
12. Contact enquiries are stored and accessible only to authorised
    staff.
13. Newsletter consent and unsubscribe states are respected.
14. Required policy pages are published.
15. Critical errors are logged without exposing secrets.
16. Production configuration and backup/recovery procedures are
    documented.
17. The product owner completes user acceptance testing and approves
    launch.

## 18.2 Required test categories

-   Unit tests for business rules and validation.
-   Integration tests for database, payment and email workflows.
-   End-to-end tests for key visitor and administrator journeys.
-   Payment tests using the provider's test environment.
-   Webhook signature, replay and idempotency tests.
-   Access-control and authorisation tests.
-   Responsive tests across common viewport sizes.
-   Accessibility checks.
-   Performance checks.
-   Backup and restoration checks.

# 19. Risks and mitigations

  -----------------------------------------------------------------------
  Risk                    Potential impact        Mitigation
  ----------------------- ----------------------- -----------------------
  Unconfirmed product     Rework and launch       Obtain written scope
  scope                   delays                  approval before
                                                  implementation

  Missing content or      Incomplete or           Use a content checklist
  brand assets            placeholder-heavy       and deadlines
                          website                 

  Payment configuration   Checkout cannot launch  Confirm account
  delays                                          ownership, verification
                                                  and credentials early

  Incorrect payment-state Incorrect fulfilment or Verify server-side and
  handling                financial records       test webhook
                                                  idempotency

  Digital file exposure   Unauthorised            Use private storage and
                          distribution            expiring authorised
                                                  links

  Unclear shipping        Customer                Confirm regions, costs,
  process                 dissatisfaction         timelines and
                                                  fulfilment owner

  Email deliverability    Customers miss order    Configure sender
  problems                messages                authentication and test
                                                  delivery

  Excessive MVP scope     Delayed launch          Enforce MVP priorities
                                                  and defer optional
                                                  features

  Administrator account   Website or              Strong authentication,
  compromise              customer-data exposure  least privilege and
                                                  audit logs

  Unapproved claims or    Reputational or legal   Require owner approval
  images                  risk                    and usage rights
  -----------------------------------------------------------------------

# 20. Open decisions requiring stakeholder confirmation

The following items must be resolved before the relevant implementation
work is finalised.

  ------------------------------------------------------------------------
                            \# Decision              Current position
  ---------------------------- --------------------- ---------------------
                             1 Is THE DIVINE         Confirm positioning
                               HERITAGE primarily a  
                               personal-brand        
                               website, a store, or  
                               an equal combination? 

                             2 Which public sections Proposed sections
                               are definitely        listed above
                               required at launch?   

                             3 Is a community        Not included unless
                               feature required?     explicitly approved

                             4 Is Final Year         Previously discussed;
                               Chronicles the first  confirm
                               product?              

                             5 Will digital and      Confirm
                               physical editions     
                               both be available at  
                               launch?               

                             6 What are the product  Awaiting owner
                               prices, formats and   
                               launch dates?         

                             7 Which                 Confirm
                               countries/regions can 
                               customers purchase    
                               from?                 

                             8 Which                 Confirm
                               currency/currencies   
                               will be displayed and 
                               charged?              

                             9 Who owns and          Confirm account owner
                               administers the       and verification
                               Paystack business     
                               account?              

                            10 Is guest checkout     Proposed
                               sufficient for        
                               launch?               

                            11 Are customer accounts Not proposed for MVP
                               required?             

                            12 What are the refund,  Owner approval
                               cancellation and      required
                               digital-download      
                               policies?             

                            13 Which courier or      Manual fulfilment
                               delivery process will proposed
                               handle physical       
                               orders?               

                            14 What download expiry  Confirm
                               and download limits   
                               should apply?         

                            15 Should newsletter     Confirm
                               subscriptions use     
                               double opt-in?        

                            16 What official sender  Confirm
                               name and email        
                               address should Brevo  
                               use?                  

                            17 Which database        Technical sign-off
                               provider and ORM will required
                               be used?              

                            18 Which private         Technical sign-off
                               file-storage provider required
                               will be used?         

                            19 Which domain and      Confirm
                               hosting arrangement   
                               will be used?         

                            20 Which analytics       Confirm
                               provider and          
                               cookie/consent        
                               approach are          
                               required?             

                            21 Who will be the Super Confirm
                               Administrator and who 
                               else needs admin      
                               access?               

                            22 Who approves content  Confirm operational
                               and handles customer  ownership
                               enquiries/orders      
                               after launch?         
  ------------------------------------------------------------------------

# 21. Launch checklist

## Product and content

-   [ ] MVP scope approved by Mr Emmanuel.
-   [ ] Navigation and page list approved.
-   [ ] Biography and brand copy approved.
-   [ ] All images and assets approved for use.
-   [ ] Product descriptions, prices and files confirmed.
-   [ ] Contact and social links verified.
-   [ ] Community and other optional features explicitly scoped or
    excluded.

## Commerce

-   [ ] Paystack account is active and appropriately verified.
-   [ ] Production credentials are configured securely.
-   [ ] Test and live payment flows are validated.
-   [ ] Refund and cancellation policies are published.
-   [ ] Digital delivery is tested.
-   [ ] Physical fulfilment and shipping policy are confirmed, if
    applicable.

## Email and privacy

-   [ ] Brevo account and sender identity are configured.
-   [ ] Domain authentication is completed.
-   [ ] Transactional emails are tested.
-   [ ] Newsletter consent and unsubscribe flow are tested.
-   [ ] Privacy policy and terms are published.

## Technical and operational

-   [ ] Production environment is configured.
-   [ ] Admin accounts and roles are reviewed.
-   [ ] Backups and recovery are tested.
-   [ ] Security and accessibility checks are completed.
-   [ ] Monitoring and error logging are active.
-   [ ] Owner acceptance testing is complete.
-   [ ] Launch approval is recorded.

# 22. Change management

Changes to the approved MVP should be recorded with:

-   Description of the requested change.
-   Reason and expected user/business benefit.
-   Impact on scope, schedule, cost, architecture and security.
-   Dependencies and risks.
-   Approval from the product owner.

A change should not be considered approved merely because it appears in
a conversation or design mock-up. The product owner and delivery lead
should agree on material scope changes before implementation.

# 23. Approval

This document is a product planning baseline. It becomes the approved
PRD when the product owner confirms the scope, key user journeys, launch
priorities and outstanding business decisions.

  Role               Name          Approval   Date
  ------------------ ------------- ---------- ------
  Product owner      Mr Emmanuel   Pending    
  Development lead   Pending       Pending    

------------------------------------------------------------------------

## Appendix A --- Glossary

  -----------------------------------------------------------------------
  Term                                Meaning
  ----------------------------------- -----------------------------------
  PRD                                 Product Requirements Document;
                                      defines what the product should
                                      achieve and what users need

  MVP                                 Minimum Viable Product; the
                                      smallest useful release that meets
                                      the agreed launch goals

  CMS                                 Content Management System

  Digital product                     A product delivered electronically,
                                      such as an e-book or downloadable
                                      file

  Physical product                    A tangible item that must be
                                      packaged and delivered

  Payment verification                Server-side confirmation that a
                                      payment provider reports a
                                      transaction as successful

  Webhook                             A server-to-server notification
                                      sent by an external service

  Idempotency                         A property that makes repeated
                                      processing safe without duplicating
                                      an operation

  RBAC                                Role-Based Access Control

  UAT                                 User Acceptance Testing
  -----------------------------------------------------------------------

## Appendix B --- Related project documentation

This PRD should be maintained alongside:

1.  **Development SRS:** technical architecture, database design, API
    contracts, security implementation and deployment details.
2.  **UI/UX specification:** approved visual direction, responsive
    layouts, page designs and component behaviour.
3.  **Content inventory:** approved copy, imagery, product details and
    publication status.
4.  **Test plan:** test cases mapped to requirements and acceptance
    criteria.
5.  **Operations guide:** administrator instructions, order handling,
    backups and incident procedures.
