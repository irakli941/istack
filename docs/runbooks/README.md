# Runbooks

Steps for running the live system. Written when the thing they describe goes live, and corrected each time one is used.

| When | Page |
|---|---|

Before the first real user there is a page for each of: deploy and roll back, restore a backup (tried once), rotate each secret, and each outside service being down.

## The first five minutes, whatever broke
1. Read the error tracker and the server logs around that time.
2. Check the service's status page.
3. Could people get something wrong, or twice? Pause that part first, then look for the cause.
4. Write down what happened, when, and what you did. Personal data or a leaked secret makes it a security incident: rotate the secret, and tell the owner at once.
