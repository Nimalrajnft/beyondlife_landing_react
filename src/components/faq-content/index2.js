import React, { useState } from "react";
import "./styles.scss";
import Plus from "../../media/plus.png";
import Minus from "../../media/minus.png";

const index = () => {
  return (
    <>
      <div className="mainWrapper">
        <div className="faq_header">
          <h2>FAQ's</h2>
        </div>
        <div className="faq_wrapper">
          <div className="faq_wr">
            <h1>The Basics of NFT</h1>
            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">What is an NFT? </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    A Non Fungible token or NFT, that as it is commonly
                    abbreviated, is either a digital representation of asset or
                    a digital object that exists on a decentralized ledger. A
                    Non-fungible token, as the name implies, is indivisible and
                    unique. An NFT has a variety of applications including but
                    not limited to provenance, record-keeping, elimination of
                    intermediaries for artists, and a lot more! They can also
                    serve as proof of authenticity for collectibles like
                    original audio, video and digital images.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      How is it any different from a normal art or image that I
                      have?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The art that you have might not have inherent proof that it
                    was created by the author except for the verbal claim. There
                    are chances that the records might be lost in transit from
                    one collector to another. However, with blockchain
                    technology that powers the NFT, it is possible to prove the
                    authenticity and also keep a record of the previous
                    collectors.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      Why can’t I just download or screenshot the image?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    You can surely download or screenshot but it will be just
                    the ‘image’ without the attributes and the properties that
                    make the object unique, all of which is stored on the
                    blockchain. While you may possess the ‘image’, it might not
                    carry the properties and attributes that make it valuable,
                    which means it is yet another image that does not carry
                    value in secondary markets.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  {" "}
                  <h3>
                   
                    <span class="title-name">
                      How do I prove that I have the original image or audio or
                      video?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    There is no separate effort required from your side to prove
                    its originality. This task of establishing authenticity is
                    adequately taken care of by the technology that powers NFT.
                    In fact, this hassle-free process of proving makes the NFTs
                    an ideal digital collectible investment.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  {" "}
                  <h3>
                    
                    <span class="title-name">
                      Why should I even invest in NFTs?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    NFTs represent collectibles in the digital space. Investing
                    in collectibles with provable lineage and value is never a
                    bad idea. It is to be noted that collectibles might be
                    subjective in their value. Some NFT collectibles have grown
                    by over 100x of their original value over a period of just
                    days.{" "}
                  </p>
                </>
              }
              show={false}
            />
            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      Considering crypto’s legal stance, will my NFT’s value
                      dilute at any time?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    While ‘cryptocurrency’ might have its share of legal
                    uncertainty, the technology behind NFTs does not have such
                    hassles. A lot of jurisdictions are catching up to
                    accommodate this new dependable technology, considering them
                    as legally valid proofs and pieces of evidence. Therefore,
                    your NFT will always hold its value. It is also to be
                    remembered that the NFT is inherently valuable and the
                    technology only serves as a tool to prove its authenticity
                    and keep a record of the NFT transactions.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      What determines the value of an NFT art, music or video?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The value of any NFT, as much as it is for any collectible,
                    is subjective and it might not be possible to fit it into an
                    equation. However, certain factors like the rarity of the
                    NFT, the person launching it, the asset/collectible it
                    represents, and the profile of people owning other similar
                    NFTs are known to increase the value.{" "}
                  </p>
                  <p>
                    For example, an NFT featuring the greatest and legendary
                    comic character creator is bound to fetch high value, both
                    at launch and in secondary marketplaces.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">How do I purchase an NFT? </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Now you can buy NFT with both USDT and fiat currency. An NFT
                    can simply be purchased by adding crypto assets to your
                    corresponding crypto account wallet or load balance to your
                    fiat (USD/INR) wallet through Credit or Debit cards so that
                    you can use the amount to buy an NFT from our collection.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      Are NFTs considered as assets?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Non-fungible tokens can be considered as digital assets that
                    have hardwired lineage on the blockchain. They can be traded
                    on secondary markets or passed on to anyone you wish to,
                    with full provenance like any original artwork in the real
                    world that retains its value forever.
                  </p>
                </>
              }
              show={false}
            />
            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      How will the authenticity of my NFT be determined and
                      provable after I buy it?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    Since the NFT is built on the Blockchain, all the attributes
                    and properties associated with the NFT are carried forward.
                    The inherent properties of the NFT Blockchain will take care
                    to establish authenticity. In fact, the simplicity of
                    provenance makes the NFTs a preferred digital collectible.
                    We encourage you to read the Terms and Conditions for
                    further details.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      Does owning an NFT mean that I hold copyrights over the
                      content?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Buying this NFT entitles you to certain rights and also
                    restricts you from using the NFT in certain ways. We
                    encourage you to read the terms and conditions to understand
                    the details.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      Can I display the NFT on a public platform?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    You can display your NFT on certain public platforms for
                    non-commercial purposes. You should not engage in any
                    commercial activity using your NFT. We encourage you to read
                    the terms and conditions to understand your rights,
                    responsibilities, and restrictions.
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>About BeyondLife.club & GuardianLink</h1>
            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">What is BeyondLife.club?</span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    BeyondLife.club is a premium NFT platform that enables
                    creators to launch their NFTs in their own launchpad.
                    BeyondLife.club has already launched India’s biggest
                    celebrity NFT collection AmitabhNFT and also have launched
                    Stan Lee’s Chakra The Invincible NFT collection.
                  </p>
                </>
              }
              show={false}
            />
            <Accordian
              head={
                <>
                  {" "}
                  <h3>
                    
                    <span class="title-name">What is GuardianLink? </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    GuardianLink, a no-code NFT platform with a built-in
                    Legitimacy Protocol. GuardianLink is a one-of-a-kind NFT
                    platform that enables creators, brands and celebrities
                    worldwide, to curate their NFTs in their own launchpads.
                    GuardianLink powers BeyondLife.club, all its functionalities
                    and attributes.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      What blockchain are you using to power your NFT?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Our launchpad is powered by the Polygon Blockchain. Polygon
                    has been preferred in terms of its scalability across the
                    globe and because it has low gas fees. We do not, however,
                    guarantee that the claims we have made will be held true in
                    the future as it is completely not in our control.
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>BeyondLife.club’s NFT</h1>
            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What is the Amitabh Bachchan NFT?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    Amitabh Bachchan NFT is a set of limited edition digital
                    collectibles featuring the Bollywood superstar. It includes
                    some of the most exclusive creations featuring the legend
                    himself. That includes Madhushala, verses by Harivansh Rai
                    Bachchan in Amitabh Bachchan’s voice, vintage movie posters,
                    Poster autographing moments and BigB Punks. If you purchase
                    them, you will be among the very few to be the owner of
                    these exclusive NFTs!
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  {" "}
                  <h3>
                   
                    <span class="title-name">
                      {" "}
                      What is the Chakra the Invincible NFT?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Chakra the Invincible NFT is a set of limited edition
                    digital collectibles featuring the Chakra, one of the first
                    international superheroes co-created by Stan Lee. It
                    includes some of the most exclusive creations like 3D comic
                    book covers, animations, stills, and a super-exclusive Stan
                    Lee B'day special NFT! If you purchase them, you will be
                    among the very few to be the owner of these exclusive NFTs!
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>BeyondLife.club Profile Overview </h1>

            <Accordian
              head={
                <>
                  {" "}
                  <h3>
                    
                    <span class="title-name">
                      How do I create a profile on BeyondLife.club?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    Creating a profile on BeyondLife.club is simple and
                    straightforward. All you need to do is enter your email
                    address and a valid password that complies with our password
                    policy. You will be sent an OTP to confirm your account and
                    once you click on the link, you are all set to access your
                    account and it will automatically create a profile on
                    BeyondLife.club. The profile is common for both buying &
                    selling of NFTs on BeyondLife.club.
                  </p>
                </>
              }
              show={false}
            />
            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      How do I update my profile information?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    You will find an option to edit your profile on the
                    top-right corner of the interface. You can click on the edit
                    icon and make the necessary changes. You can change your
                    first name, your last name, and details about your social
                    profiles.
                  </p>
                  <p>
                    You also have an option to make your profile private, you
                    want your information not viewable by other people who use
                    the BeyondLife.club platform.
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>The BeyondLife.club NFT Launchpad</h1>

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      How do I become eligible to purchase the NFT?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    All you need to do is create your account on our platform
                    and fund your wallet with the appropriate amount of money.
                  </p>
                  <p>
                    You can either participate in the auction or purchase the
                    NFT directly through the BeyondLife.club marketplace.{" "}
                  </p>

                  <p>
                    It is to be noted that, you will need to agree to our terms
                    and conditions to be eligible to purchase the NFT.
                  </p>
                </>
              }
              show={false}
            />
            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">How do I buy NFTs? </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    You can load your BeyondLife.club wallet with enough funds
                    and you can either choose to buy or enter the auction of our
                    exclusive NFTs. It is to be noted that, you have agreed to
                    the terms and conditions, and you accept that you are, in
                    every way, eligible to engage in the act of buying or
                    participating in the auction, whichever is applicable.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What is the difference between direct buying and bidding?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    In direct buying, you can just pay the amount stated as the
                    price of the NFT and immediately buy it. In an auction, you
                    will have to enter a bid price, and at the end of the
                    auction, you will have to be the highest bidder to be
                    eligible to win the NFT.
                  </p>
                  <p>
                    It is to be noted that even the option of buying has a
                    certain time window after which you cannot buy the NFT. Once
                    the auction ends, that particular item listed for bidding
                    will not be available anymore.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      Is there a minimum bid for NFT on the BeyondLife.club
                      launchpad?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Every NFT listed on the BeyondLife.club platform has a
                    minimum bid for that particular NFT. The bidding amount that
                    you place cannot be lower than the minimum bid.
                  </p>

                  <p>
                    Any amount entered as the bid amount that is less than the
                    minimum bid will not be considered or valid.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What happens if someone places a higher bid than my bid?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    If someone places a higher bid than you, you will forfeit
                    the chance of winning the auction. However, until the
                    auction is open, you can bid for a higher amount.
                  </p>
                  <p>
                    The user who bids the highest will be considered to be
                    eligible to own the NFT.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What will happen if my bid is the highest?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    If your bid is the highest at the end of the auction, you
                    are considered as the winner of the NFT auction. The NFT
                    will become a part of your owned NFTs and you can claim it
                    at any time of your choice, subject to the terms and
                    conditions of the platform.
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>The BeyondLife.club Wallet</h1>

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">What is a wallet? </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    The wallet, in the context of our platform, is a software
                    that holds access to the funds that you will use to transact
                    with our platform. Please note that the wallet is common for
                    the launchpad and the marketplace,for both buyer and the
                    seller.
                  </p>
                  <p>
                    The cryptocurrency wallet that we use is a custodial wallet
                    and the services are provided by a third-party service
                    provider.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">Why is a wallet necessary? </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The wallet is central to your transactions with the
                    platform. Since everything exists on the Blockchain and
                    transactions have to be carried out within the Blockchain
                    for the purpose of purchasing NFTs, a wallet is a component
                    of uncompromising importance.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                  
                    <span class="title-name">
                      How can I load money into my wallet?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    You can fund your wallet with three different options. You
                    will need to click on the “deposit” button available on the
                    top left of the profile, and you will be taken to a page
                    where you can proceed to fund your wallet.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What are the payment options available?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    As of now, you can find your wallet either using the payment
                    gateway, card payment method or by using UPI, or by
                    transferring from another cryptocurrency wallet.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What are the currencies accepted by your wallet?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    It is to be noted that the Wallet supported by the platform
                    will only accept the specific crypto coin USDT over specific
                    protocols like/similar to ERC-20 for Ethereum, and Polygon,
                    and BEP-20 for Binance Smart Chain Blockchains. While we may
                    support other currency types and payment methods in the
                    future, they will not be accepted unless and until
                    explicitly stated on our terms and conditions.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      I have other coins like Bitcoin and Ether. Can I use them
                      to load money?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Unfortunately, you cannot use them directly to buy NFTs from
                    our platform or fund your wallet. Alternatively, you can
                    consider changing them to USDT on cryptocurrency exchanges.
                    You can then use that currency to fund your wallet.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      What happens to my unused wallet funds?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    You will be able to withdraw the unused wallet funds after
                    seven days of you funding the wallet. The amount that can be
                    withdrawn and the conditions to be met before initiating the
                    withdrawal process are defined in our terms and conditions.
                    We urge you to go through the document in detail.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What if I get a transaction confirmation SMS and my wallet
                      doesn’t reflect the payment?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    If you get your transaction confirmation SMS and if the
                    wallet does not reflect the payment, in most cases, the
                    financial institution will credit the amount back to your
                    account. In rare cases, you may contact our third-party
                    payment services provider for support.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      How do I withdraw funds from my BeyondLife.club wallet?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    At any point in time, you can choose to withdraw the
                    available funds that are displayed on your BeyondLife.club
                    wallet. They will be withdrawn to the payment method that
                    you used to fund them.{" "}
                  </p>
                  <p>
                    Applicable processing fees and charges levied by your
                    financial institution/payment instrument will be deducted
                    before the final crediting of the wallet balance to your
                    payment instrument. It is to be noted that you can only
                    withdraw your available funds and not the funds that are on
                    hold because of the bids that you have placed.
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>For the NFT Launchpad Buyers & Bidders</h1>

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">How do I buy NFTs? </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    You can load your BeyondLife.club wallet with enough funds
                    and you can either choose to buy or enter the auction of our
                    exclusive NFTs. It is to be noted that, you have agreed to
                    the terms and conditions, and you accept that you are, in
                    every way, eligible to engage in the act of buying or
                    participating in the auction, whichever is applicable.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      What is the difference between direct buying and bidding?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    In direct buying, you can just pay the amount stated as the
                    price of the NFT and immediately buy it. In an auction, you
                    will have to enter a bid price, and at the end of the
                    auction, you will have to be the highest bidder to be
                    eligible to win the NFT.{" "}
                  </p>
                  <p>
                    It is to be noted that even the option of buying has a
                    certain time window after which you cannot buy the NFT. Once
                    the auction ends, that particular item listed for bidding
                    will not be available anymore.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      Is there a minimum bid for every NFT?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Every NFT listed on the BeyondLife.club platform has a
                    minimum bid for that particular NFT. The bidding amount that
                    you place cannot be lower than the minimum bid.
                  </p>
                  <p>
                    Any amount entered as the bid amount that is less than the
                    minimum bid will not be considered or valid.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What happens if someone places a higher bid than my bid?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    If someone places a higher bid than you, you will forfeit
                    the chance of winning the auction. However, until the
                    auction is open, you can bid for a higher amount.
                  </p>
                  <p>
                    The user who bids the highest will be considered eligible to
                    own the NFT.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What will happen if my bid is the highest?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    If your bid is the highest at the end of the auction, you
                    are considered the winner of the NFT auction. The NFT will
                    become a part of your owned NFTs and you can claim it at any
                    time of your choice, subject to the terms and conditions of
                    the platform.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">How do I claim my NFT? </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    You do not have to claim your NFTs. With our system in
                    place, the process of claiming your NFT is completely
                    automated. The NFT will be claimed to your collection as
                    soon as it is minted.{" "}
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>Amitabh Bachchan NFTs</h1>

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What are the NFTs that you offer as the official platform
                      of Amitabh NFTs?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    As a part of the first phase of the Amitabh Bachchan NFT
                    launch, we offer four different categories of NFTs.
                  </p>
                  <ul>
                    <li>The first category is Madhushala</li>
                    <li>The second category is the BigB Loot Box. </li>
                    <li>
                      The third category is Autographed Original Physical
                      Posters.
                    </li>
                    <li>
                      The fourth category is a set of illustrations of Amitabh
                      Bachchan art and BigB Punks.
                    </li>
                  </ul>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      What is Madhushala? How many Madhushala NFTs are
                      available?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Madhushala is a classic Hindi poetry written by Amitabh
                    Bachchan‘s father Shri. Harivansh Rai Bachchan. You will own
                    an audio version of the poetry recorded in Amitabh
                    Bachchan’s voice, as an NFT. There is one version available
                    in Hindi and one version available in English.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What movie posters are available as NFTs?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    You can check out the posters available for buying in the
                    drop details page. Amitabh Bachchan iconic movie posters and
                    him autographing those are true treasures under this
                    section.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">What is the BigB Loot Box? </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The BigB Loot Box is a chance for you to win exclusive
                    Amitabh Bachchan NFTs, brought to you by BeyondLife.club.{" "}
                  </p>
                  <p>
                    You can purchase one or any number of these loot boxes, and
                    in it, you can win an assured NFT in every box. You can
                    either find autographed posters or NFT art or BigB Punks
                    inside the box.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">What are BigB punks? </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    BigB punks are collectible artistic representations of
                    Amitabh Bachchan with certain attributes and properties that
                    make them special. BigB punks are smart contract generated
                    NFTs that register the trademark in the NFT space.{" "}
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>Stan Lee’s Chakra the Invincible NFTs</h1>

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      What are the NFTs that you offer as the official platform
                      of Chakra the Invincible NFTs?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    As a part of the first phase of the Chakra the Invincible
                    NFT launch, we offer seven different categories of NFTs.
                  </p>
                  <ul>
                    <li>Characters Stills "Loot Box"</li>
                    <li>Chakra ArtPunks - Character Stills "Auction"</li>
                    <li>
                      Chakra “The Jumbo Jukebox”, comprising comic book covers
                      and animated videos
                    </li>
                    <li>Comic Book Cover - Limited Editions</li>
                    <li>3D Animations of Seven Chakra Powers </li>
                    <li>Stan Lee's 99th B'day Special</li>
                  </ul>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      What is Stan Lee’s B’day Special NFT?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The legendary comic creator, Stan Lee’s 99th B’day was on
                    28th December 2021. To honor this prolific creator and pay a
                    tribute on his birthday, we’ve created an exclusive set of
                    Stan Lee collectible NFTs that will feature some elements
                    that you’ve never seen before!{" "}
                  </p>
                  <p>It’s bound to be one of the most historic NFTs ever. </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">What are Chakra Artpunks?</span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Chakra Artpunks are generative images featuring different
                    characters in Chakra comics. Every still features the
                    character with their unique attributes and accessories.
                    These stills are rare and unique.{" "}
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      What is the Character Stills Loot Box?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The Loot Box is a chance for you to win Chakra the
                    Invincible NFTs, brought to you by BeyondLife.club{" "}
                  </p>
                  <p>
                    You can purchase one or any number of these loot boxes, and
                    in it, you can win an assured NFT in every box. You will
                    find an assured Chakra the Invincible character still NFT
                    inside the box.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      Why should I buy your Chakra the Invincible NFT?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The Chakra the Invincible NFT is the first of its kind, rare
                    art NFT featuring the first Indian superhero co-created by
                    Stan Lee. As you may have observed, every NFT has been
                    hitting high prices in secondary markets, and they bring
                    with them, an inherent proof of authenticity.
                  </p>
                  <p>
                    By owning the Chakra the Invincible NFT, you become one of
                    the very few rightful owners of this rare digital
                    collectible.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                  
                    <span class="title-name">
                      As a purchaser of the Chakra the Invincible NFT, what
                      additional privileges do I get?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The winner of the premium auctions will receive an extremely
                    limited Chakra The Invincible lithograph hand-signed by Stan
                    Lee several years ago.
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>The BeyondLife.club Marketplace</h1>

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      What is the BeyondLife.club marketplace?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The BeyondLife.club marketplace is a platform that
                    facilitates buying and trading of NFTs purchased on the
                    BeyondLife.club launchpad. The platform provides an
                    interface for buyers and sellers to interact with each other
                    and trade the NFTs they have/want to buy.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      How do I sign up for the BeyondLife.club marketplace?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    If you have already bought/bid and one and NFT on the
                    BeyondLife.club launchpad, you have already signed up for
                    buying and trading of NFTs on BeyondLife.club. You will need
                    only a single account for both selling and buying NFTs on
                    BeyondLife.club.
                  </p>
                  <p>
                    You can refer to the section on how to create a profile to
                    know how to sign up for the BeyondLife.club marketplace. You
                    can also edit your profile and add your social media
                    handles.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      How do I pay for or get the payment for the NFTs?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Your profile has a{" "}
                    <a class="" href="javascript:;" id="faq_link">
                      {" "}
                      <u> wallet</u>
                    </a>{" "}
                    attached to it and you can fund your wallet with different
                    payment methods. You can refer to the wallet section of the
                    FAQs.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      Is an NFT purchase reversible/refundable?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Once you have bought/traded your NFT, it is irreversible and
                    the transaction amount is nonrefundable. If you have
                    purchased the NFT, however, you can consider selling them
                    again on the marketplace.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      What is the difference between ERC-721 and ERC-1155?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    ERC-721 and ERC-1155 are different token standards that are
                    governed by protocol-determined functionalities.
                  </p>
                  <p>
                    ERC-721 token is just one edition that has particular
                    attributes or metadata defined for each token present in the
                    contract. Hence ERC 721 tokens are referred to as 1/1 NFTs.
                    ERC 721 contract will have multiple tokens all unique inside
                    it.
                  </p>
                  <p>
                    Whereas an ERC 1155 token has everything similar to ERC 721
                    token but in editions/copies of each token, present in the
                    same contract.
                  </p>
                  <p>
                    As a result, both token contracts have provisions for and
                    can serve a different purpose based on the creators' vision
                    for the project.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  {" "}
                  <h3>
                   
                    <span class="title-name">
                      Who do I contact for any questions/queries I might have?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    You can get in touch with us at the email address
                    support@BeyondLife.club. You may refer to the terms and
                    conditions for any other discrepancy/difficulty you might
                    face with BeyondLife.club.
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>Selling on the BeyondLife.club Marketplace </h1>

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      How do I become eligible to sell my NFT on the
                      BeyondLife.club marketplace?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    If you have purchased/won the auction for any NFT listed
                    before on BeyondLife.club, and you have them listed under
                    the “my NFTs“ section of your profile, you are eligible to
                    sell your NFT on the BeyondLife.club marketplace.
                  </p>
                  <p>
                    BeyondLife.club does not charge any amount for listing your
                    NFT for selling. Every NFT collector with at least one NFT
                    in their possession is eligible to sell on BeyondLife.club.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      What are the different options available for selling my
                      NFT?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    As you may have known, there are two different standards of
                    NFTs: ERC-721 and ERC-1155.
                  </p>
                  <p>
                    ERC-721 NFTs can be listed for either direct buying or for
                    bidding or a combination of both. ERC-1155 NFTs, however,
                    can only be listed for direct buying and not for bidding.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What is the process of listing an NFT that I own for sale?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    You will need to navigate to the “my NFTs“ section on your
                    profile and click on the particular NFT that you would like
                    to list for sale. Before you do so, you will need to ensure
                    if your NFT belongs to the ERC-721 category or the ERC-1155
                    category.
                  </p>
                  <p>
                    If you have chosen an ERC-721 NFT, you will have an option
                    to either list your NFT for direct selling or for bidding or
                    for both.{" "}
                  </p>
                  <p>
                    If you have chosen direct selling, you will have to enter
                    the sale amount. If you have chosen to list the NFT for
                    bidding, you will have to list the minimum bid amount. If
                    you have chosen both options, you will need to list a sale
                    price and a minimum bid.
                  </p>
                  <p>
                    If you have an ERC-1155 NFT, you can only put it up for
                    direct selling.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      Can I edit the price of an NFT that has been put up for
                      sale?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    You cannot edit the price of the NFT that has been put up
                    for sale. You can, however, remove the NFT from the listing
                    and put it up for sale again with the edited price.
                  </p>
                  <p>
                    If your NFT has been listed for bidding, it should be noted
                    that removing your NFT from being listed immediately cancels
                    all the bids your NFT has received so far. Any person who
                    has placed a bid on your NFT will have the bidding amount
                    returned to their available balance on the BeyondLife.club
                    wallet.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      How can I list an ERC-1155 NFT for sale?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    As you may have known, the ERC-1155 NFT can only be listed
                    for direct selling. You can click on the specific NFT you
                    would like to sell on the “my NFTs“ section of your profile.
                    You can specify the price of the NFT that you would like to
                    sell it for.
                  </p>
                  <p>
                    It is to be noted that if you own multiple copies of a
                    single ERC-1155 NFT, you can specify the number of NFTs you
                    would like to sell. You can also cancel the sale of a
                    specific number of NFTs.
                  </p>
                </>
              }
              show={false}
            />
            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      How long can I list the NFT for bidding?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    As of now, there is no time limit for keeping your NFT open
                    for bidding. The bidding for your NFTs will be active until
                    you choose to close them. However, you will need to manually
                    close the sale of your NFTs or the bidding will go on
                    forever.
                  </p>
                </>
              }
              show={false}
            />
            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What happens after a person places a bid on my NFT?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    As soon as a prospective buyer places a bid on your NFT, you
                    will be notified via push notifications and an email. You
                    are required to acknowledge the bid within seven days of the
                    bid being placed. Otherwise, the bid will lapse and will
                    revert to the previously acknowledged bid.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      How do I remove an NFT from being listed on sale?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    You can navigate to the section where all the NFTs listed
                    for sale are displayed. You can choose the particular NFT
                    that you would like to delist from being on sale, and choose
                    the option to cancel the sale. It is to be noted that you
                    cannot partly remove the NFT from being listed only for
                    selling or for bidding. If you would like to remove your NFT
                    partly, you have to list the NFT for sale from scratch.
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>Buying on the BeyondLife.club Marketplace </h1>

            <Accordian
              head={
                <>
                  {" "}
                  <h3>
                    
                    <span class="title-name">
                      How do I become eligible to buy an NFT on BeyondLife.club?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    All you need to do is create an account using your email
                    address on the BeyondLife.club website and you are eligible
                    to buy your NFTs after funding your wallet. The details
                    about funding your wallet can be found in the
                    “BeyondLife.club wallet“ section of the FAQ document.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      How do I find the NFTs that I can buy?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    You will be provided with a list of NFTs available for sale
                    as soon as you open the BeyondLife.club marketplace website.
                    You will also be able to see the list of top sellers and the
                    top selling NFTs.
                  </p>
                  <p>
                    You also have an option to use filters to find the exact NFT
                    you would like to buy. You can filter by the NFT type, the
                    sale type, and the collection to fit the NFT belongs.
                  </p>
                </>
              }
              show={false}
            />
            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What are the different options available for buying an NFT
                      on BeyondLife.club?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Based on the listing type, you can choose to directly buy
                    the NFT that is listed for sale. Alternatively, if an NFT is
                    listed for bidding, you can place your bid on the NFT two
                    get a chance to make that NFT yours.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                  
                    <span class="title-name">
                      How does bidding on the NFT work?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    You have to have sufficient wallet balance to place a valid
                    bid on the NFT of your choice (provided it is listed for
                    bidding). Once you click on the NFT, you will have an option
                    to place your bid on the particular NFT.
                  </p>
                  <p>
                    It is to be noted that the new bid that you placed should be
                    at least $5 higher than the earlier bid.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                  
                    <span class="title-name">
                      Is it possible to buy and bid simultaneously?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    For a single NFT, it is not possible to buy and bid at the
                    same time. You can, however, do so for different NFTs. It
                    should also be noted that if you intend to immediately buy
                    the NFT, it might not make sense to place a bid on it.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                  
                    <span class="title-name">
                      Why is it that some NFTs are available only for direct
                      selling and not for bidding?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    As you may have known, there are two different types of
                    NFTs, ERC-721 and ERC-1155. ERC-721 NFTs can be listed
                    either for selling or bidding. ERC-1155 NFTs, however, can
                    only be directly sold and cannot be put up for bidding.
                  </p>
                  <p>
                    In addition, whether or not to sell the ERC-721 NFT through
                    direct selling or by opening it up for bidding entirely
                    depends on the discretion of the seller who is in possession
                    of the NFT.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      Who determines the price of the NFT?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    The price of the NFT completely depends on the discretion of
                    the seller. BeyondLife.club does not in any way influence
                    the prices of the NFTs being listed on the BeyondLife.club
                    marketplace.{" "}
                  </p>
                </>
              }
              show={false}
            />
          </div>
          <div className="faq_wr">
            <h1>Troubleshooting</h1>

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      Why am I not able to see the balance in my wallet even
                      after the money was debited from my payment instrument?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    You can check with your payment instrument/financial
                    institution for the exact status. You can also notify us
                    through our support email, and we will, with our limits and
                    scope, address the issues for you.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      When will I be able to see the NFTs I have acquired under
                      the “my NFTs“ section of my profile?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    There is a certain time window involved in processing the
                    transfer of your NFT on the blockchain. The entire process
                    should not take more than a few minutes. If you, however,
                    feel there is an undue delay, you can contact our support
                    team.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      I accidentally purchased an NFT that I did not intend to.
                      Will I be able to get a refund/return my NFT?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Unfortunately, the purchase of NFTs is non-returnable and
                    not refundable. You can, however, try to sell your NFT on
                    the marketplace by having it listed.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      What is the artist fee and the service fee that is charged
                      for every transaction?{" "}
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The artist fee, as the name implies, is the fee given to the
                    artist or the inspiration for creating/inspiring the NFT. It
                    is charged as a percentage of the final price at which the
                    NFT is sold.
                  </p>
                  <p>
                    The service fee is charged for the usage of the network
                    resources to facilitate the transaction on the blockchain.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                  
                    <span class="title-name">What is Discord?</span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    It is a platform for NFT collectors and BeyondLife.club
                    enthusiasts to connect with the community and interact with
                    each other. The BeyondLife.club community is quite active on
                    Discord.
                  </p>
                  <p>
                    There are also a lot of contests and giveaways that you can
                    participate in.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      How can I get listed among the top sellers?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    The top sellers are chosen by the system based on
                    algorithms. It is determined by the number of NFTs you have
                    sold, the number of NFTs that have been listed, and the
                    average price that you have sold the NFTs for.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      How do I become an authorized seller on BeyondLife.club?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  {" "}
                  <p>
                    As of now, BeyondLife.club remains to be a launchpad for
                    athletes, brands, and celebrities to launch their NFTs, and
                    also a marketplace for the NFT collectors to sell their NFTs
                    to others.
                  </p>
                  <p>
                    Completing your KYC/AML formalities makes you an authentic
                    seller on the BeyondLife.club marketplace. It is, however,
                    not under consideration right now to create a section of
                    authorized sellers on the marketplace.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      How do I see the ownership history of the NFT?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    Every NFT will have a dedicated section that displays the
                    record of all the ownerships. This will not only help you
                    determine the accuracy of ownership but also the
                    authenticity of the NFT.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                   
                    <span class="title-name">
                      How long will it take for the withdrawn money to appear in
                      my payment instrument?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The time taken usually depends on the payment instrument and
                    the financial institution that processed your payment.
                    Crypto payments are quite likely to reflect immediately
                    depending on the accuracy of your wallet address.
                  </p>
                  <p>
                    Should you face any unusual delay, you can contact our
                    support team.
                  </p>
                </>
              }
              show={false}
            />

            <Accordian
              head={
                <>
                  <h3>
                    
                    <span class="title-name">
                      How do I determine the rarity of the NFT?
                    </span>
                  </h3>
                </>
              }
              body={
                <>
                  <p>
                    The rarity of the NFT plays a crucial role in determining
                    the price. To ensure that we maintain the highest level of
                    transparency, we have provided a rarity tool that will give
                    you the rarity score associated with each NFT. It is to be
                    noted that the rarity score is relevant on the
                    BeyondLife.club marketplace. In fact, it is neither possible
                    nor allowed for anyone to sell their NFTs purchased on
                    BeyondLife.club outside the BeyondLife.club marketplace.
                  </p>
                </>
              }
              show={false}
            />
          </div>
        </div>
      </div>
    </>
  );
};

const Accordian = ({ head, body, show = false }) => {
  const [state, setState] = useState(show);

  return (
    <div className="toggle">
      <div className="toggle-title" onClick={() => setState(!state)}>
        {head}
        {state ? (<i className="minusSymbol"/>):(<i className="plusSymbol"/>)}
      </div>
      
      {state && (
        <div className="toggle-inner-final">
          <div>{body}</div>
        </div>
      )}
    </div>
  );
};

export default index;
