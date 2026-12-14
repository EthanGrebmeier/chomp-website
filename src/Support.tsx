const LEGAL_ENTITY = 'Ethan Grebmeier'
const CONTACT_EMAIL = 'contact@chompgrocery.com'
const RESPONSE_TIME = '2 business days'

export default function Support() {
  return (
    <div className="bg-chomp-blue text-chomp-cream">
      <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6 py-12 md:px-12 md:py-16">
        <header className="border-b border-chomp-cream pb-8">
          <a
            href="/"
            className="text-sm uppercase underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
          >
            &larr; Chomp
          </a>
          <h1 className="mt-6 text-4xl font-bold uppercase leading-none sm:text-5xl">Support</h1>
          <p className="mt-4 text-sm">Help with updates, accounts and shared collections.</p>
        </header>

        <div className="prose-chomp flex flex-col gap-6 pt-8 text-sm leading-6">
          <section className="flex flex-col gap-3" id="recovery">
            <h2 className="text-xl font-bold uppercase">Moving to Chomp 2</h2>
            <p>
              Sign in with the same email address you verified in the original Chomp. If asked,
              finish creating your Chomp 2 account. For eligible accounts, Chomp automatically
              restores a one-time copy of your synced lists, recipes, Saved Items and meal plans
              in a private collection called My Collection. Stay online while it downloads.
            </p>
            <p>
              Only lists you owned can transfer. Invite people again if you want to share.
              Anyone who joins can see the entire collection, including your recipes.
            </p>
            <p>
              The copy includes changes synced before the migration cutoff. Save a separate copy
              of recent edits and anything stored only on your phone. Guest data, changes after
              the cutoff and accounts with a different email need individual review.
            </p>
            <p>
              If you already updated and your lists are missing, keep the app installed.{' '}
              <a
                className="underline underline-offset-4"
                href={`mailto:${CONTACT_EMAIL}?subject=Chomp%20recovery`}
              >
                Email us about recovery
              </a>{' '}
              from your original account address if you can. Tell us which version you used, whether
              you were a guest and what is missing. We’ll verify ownership and check what we can
              recover. We may be unable to recover changes that never synced.
            </p>
            <p>Never send passwords, sign-in codes or invitation links.</p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-bold uppercase">Signing in to Chomp 2</h2>
            <p>
              Use the same sign-in method and email address you used to create your Chomp 2 account.
              If you chose Hide My Email, use Sign in with Apple. If an old sign-in link has
              expired, request a new code in the app.
            </p>
            <p>
              Guest lists stay on your device. Creating an account moves guest collections into it.
              Signing in to an existing account keeps them separate. Sign out to return to your
              guest lists, but first let all account changes finish syncing.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-bold uppercase">Joining a collection</h2>
            <p>
              Old list invitations do not work in Chomp 2. Ask the owner for a new collection
              invitation. If a link won’t open, enter the code under Join collection. Check the
              collection name before joining.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-bold uppercase">Deleting your account</h2>
            <p>
              In Chomp 2, open Account and choose Delete account. Transfer a shared collection to
              another member if they need to keep it. Deleting a collection removes it for everyone.
              To request deletion of data from an earlier version,{' '}
              <a
                className="underline underline-offset-4"
                href={`mailto:${CONTACT_EMAIL}?subject=Earlier%20Chomp%20data`}
              >
                contact us separately
              </a>
              .
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-bold uppercase">Contact Us</h2>
            <p>
              The best way to reach us is by email. We typically respond within {RESPONSE_TIME}.
            </p>
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>
                <strong className="font-semibold">Email:</strong>{' '}
                <a className="underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <strong className="font-semibold">Operator:</strong> {LEGAL_ENTITY}
              </li>
            </ul>
            <p>
              To help us resolve your issue quickly, please include your device type, app version,
              and a description of what happened, along with any steps to reproduce the problem.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-bold uppercase">Privacy and Terms</h2>
            <p>
              For details on how we handle your data and the rules that govern use of the App, see
              our{' '}
              <a className="underline underline-offset-4" href="/privacy">
                Privacy Policy
              </a>{' '}
              and{' '}
              <a className="underline underline-offset-4" href="/terms">
                Terms of Service
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
